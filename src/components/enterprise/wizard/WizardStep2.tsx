import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { 
  Check, 
  AlertTriangle, 
  Sparkles, 
  Lock,
  Scale,
  Building2,
  Utensils,
  Clock,
  ShieldCheck,
  Info
} from 'lucide-react';

interface WizardStep2Props {
  formData: {
    template: string;
    weightStrategy: string;
    selectedRedlines: string[];
  };
  updateFormData: (field: string, value: any) => void;
}

const templates = [
  { 
    id: 'recommended', 
    name: '系统推荐方案', 
    description: '基于您的企业规模和历史数据智能推荐',
    badge: '推荐',
    badgeVariant: 'default' as const
  },
  { 
    id: 'history', 
    name: '沿用历史模板', 
    description: '基于2025年项目配置，适合续签场景',
    badge: '历史',
    badgeVariant: 'secondary' as const
  },
  { 
    id: 'blank', 
    name: '从空白开始', 
    description: '完全自定义所有规则，适合专家用户',
    badge: null,
    badgeVariant: 'secondary' as const
  },
];

const weightStrategies = [
  { 
    id: 'balanced', 
    name: '均衡推荐', 
    weights: { price: 40, facility: 30, service: 30 },
    description: '适合大多数场景',
    recommended: true
  },
  { 
    id: 'price', 
    name: '成本优先', 
    weights: { price: 60, facility: 20, service: 20 },
    description: '适合预算敏感型项目'
  },
  { 
    id: 'service', 
    name: '服务优先', 
    weights: { price: 25, facility: 25, service: 50 },
    description: '适合高管差旅场景'
  },
];

const redlineRules = [
  { 
    id: 'lra', 
    name: 'LRA 最低价保障', 
    description: '酒店承诺协议价为最低可售价',
    icon: ShieldCheck,
    critical: true
  },
  { 
    id: 'breakfast', 
    name: '含早餐', 
    description: '协议价必须包含早餐',
    icon: Utensils,
    critical: false
  },
  { 
    id: 'cancel', 
    name: '18:00前免费取消', 
    description: '支持当日18点前免费取消',
    icon: Clock,
    critical: false
  },
  { 
    id: 'price_cap', 
    name: '价格上限', 
    description: '不得高于市场价120%',
    icon: Scale,
    critical: true
  },
];

export function WizardStep2({ formData, updateFormData }: WizardStep2Props) {
  const toggleRedline = (id: string) => {
    const current = formData.selectedRedlines;
    updateFormData(
      'selectedRedlines',
      current.includes(id) ? current.filter(r => r !== id) : [...current, id]
    );
  };

  // Calculate rule completeness
  const hasTemplate = !!formData.template;
  const hasWeight = !!formData.weightStrategy;
  const hasRedlines = formData.selectedRedlines.length > 0;
  const criticalRedlines = redlineRules.filter(r => r.critical).map(r => r.id);
  const hasCriticalRedlines = criticalRedlines.every(id => formData.selectedRedlines.includes(id));

  const completeness = {
    status: hasTemplate && hasWeight && hasCriticalRedlines ? 'complete' : 
            hasTemplate && hasWeight ? 'warning' : 'incomplete',
    message: !hasTemplate ? '请选择报价模板' :
             !hasWeight ? '请选择评标权重' :
             !hasCriticalRedlines ? '建议启用关键红线规则' :
             '规则配置完整，可进入下一步'
  };

  return (
    <div className="space-y-6">
      {/* Three Column Layout */}
      <div className="grid grid-cols-3 gap-4">
        {/* Column 1: Template & Weight */}
        <div className="col-span-2 space-y-5">
          {/* Template Selection */}
          <div className="space-y-3">
            <Label className="text-base font-medium">报价与评标方式</Label>
            <div className="space-y-2">
              {templates.map(template => (
                <div
                  key={template.id}
                  className={cn(
                    "p-3 border rounded-lg cursor-pointer transition-all",
                    formData.template === template.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "hover:border-muted-foreground/50"
                  )}
                  onClick={() => updateFormData('template', template.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        formData.template === template.id ? "border-primary bg-primary" : "border-muted-foreground/30"
                      )}>
                        {formData.template === template.id && (
                          <Check className="w-3 h-3 text-primary-foreground" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{template.name}</span>
                          {template.badge && (
                            <Badge variant={template.badgeVariant} className="text-xs h-5">
                              {template.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{template.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weight Strategy */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-medium">评标权重</Label>
              <span className="text-xs text-muted-foreground">先用推荐，后续可改</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {weightStrategies.map(strategy => (
                <div
                  key={strategy.id}
                  className={cn(
                    "p-3 border rounded-lg cursor-pointer transition-all text-center",
                    formData.weightStrategy === strategy.id
                      ? "border-primary bg-primary/5"
                      : "hover:border-muted-foreground/50"
                  )}
                  onClick={() => updateFormData('weightStrategy', strategy.id)}
                >
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="font-medium text-sm">{strategy.name}</span>
                    {strategy.recommended && (
                      <Sparkles className="w-3 h-3 text-primary" />
                    )}
                  </div>
                  <div className="flex justify-center gap-1 text-xs">
                    <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded">
                      价{strategy.weights.price}
                    </span>
                    <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded">
                      设{strategy.weights.facility}
                    </span>
                    <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded">
                      服{strategy.weights.service}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{strategy.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Redline Rules */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="text-base font-medium">红线规则</Label>
              <Lock className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <div className="flex items-start gap-2 p-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>红线规则一旦项目启动将被锁定，无法在项目周期内变更。请确认后再进入下一步。</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {redlineRules.map(rule => {
                const Icon = rule.icon;
                const isSelected = formData.selectedRedlines.includes(rule.id);
                return (
                  <div
                    key={rule.id}
                    className={cn(
                      "p-3 border rounded-lg cursor-pointer transition-all",
                      isSelected
                        ? "border-destructive/50 bg-destructive/5"
                        : "hover:border-muted-foreground/50"
                    )}
                    onClick={() => toggleRedline(rule.id)}
                  >
                    <div className="flex items-start gap-2">
                      <Checkbox 
                        checked={isSelected}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className={cn(
                            "w-4 h-4 shrink-0",
                            isSelected ? "text-destructive" : "text-muted-foreground"
                          )} />
                          <span className="text-sm font-medium">{rule.name}</span>
                          {rule.critical && (
                            <Badge variant="outline" className="text-xs h-4 px-1 border-destructive/50 text-destructive">
                              关键
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{rule.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Column 2: Status Sidebar */}
        <div className="space-y-4">
          <div className={cn(
            "p-4 rounded-lg border-2 sticky top-4",
            completeness.status === 'complete' ? "border-green-200 bg-green-50" :
            completeness.status === 'warning' ? "border-amber-200 bg-amber-50" :
            "border-muted bg-muted/50"
          )}>
            <div className="flex items-center gap-2 mb-3">
              {completeness.status === 'complete' ? (
                <Check className="w-5 h-5 text-green-600" />
              ) : completeness.status === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              ) : (
                <Info className="w-5 h-5 text-muted-foreground" />
              )}
              <span className={cn(
                "font-medium",
                completeness.status === 'complete' ? "text-green-700" :
                completeness.status === 'warning' ? "text-amber-700" :
                "text-muted-foreground"
              )}>
                规则完整度
              </span>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                {hasTemplate ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />
                )}
                <span className={hasTemplate ? "text-foreground" : "text-muted-foreground"}>
                  报价模板
                </span>
              </div>
              <div className="flex items-center gap-2">
                {hasWeight ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />
                )}
                <span className={hasWeight ? "text-foreground" : "text-muted-foreground"}>
                  评标权重
                </span>
              </div>
              <div className="flex items-center gap-2">
                {hasCriticalRedlines ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                )}
                <span className={hasCriticalRedlines ? "text-foreground" : "text-amber-600"}>
                  关键红线规则
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t text-xs text-muted-foreground">
              {completeness.message}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
