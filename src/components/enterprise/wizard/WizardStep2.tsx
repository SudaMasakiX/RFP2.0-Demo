import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
  Check, 
  Zap,
  FileText,
  Settings,
  Eye,
  Clock,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface WizardStep2Props {
  formData: {
    template: string;
  };
  updateFormData: (field: string, value: any) => void;
}

const templates = [
  { 
    id: 'quick', 
    name: '快速版模板', 
    icon: Zap,
    scenario: '适合价格优先、追求效率的项目',
    questions: '约 8 道核心问题',
    duration: '酒店预计 3 分钟完成',
    features: ['基础房型与价格', '早餐政策', 'LRA承诺'],
    recommended: true
  },
  { 
    id: 'professional', 
    name: '专业版模板', 
    icon: FileText,
    scenario: '价格 + 服务 + 条款综合评估',
    questions: '约 20 道标准问题',
    duration: '酒店预计 10 分钟完成',
    features: ['完整房型矩阵', '服务承诺', '取消政策', '设施评分', '合规条款'],
    recommended: false
  },
  { 
    id: 'custom', 
    name: '自定义模板', 
    icon: Settings,
    scenario: '自由编辑问题与权重，适合特殊需求',
    questions: '自定义题量',
    duration: '视配置而定',
    features: ['完全自定义问题', '自定义评分规则', '导入历史模板'],
    recommended: false
  },
];

export function WizardStep2({ formData, updateFormData }: WizardStep2Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center pb-4 border-b">
        <h3 className="text-lg font-semibold">选择报价模板</h3>
        <p className="text-sm text-muted-foreground mt-1">
          酒店将根据此模板填写报价，系统自动计算得分用于评标
        </p>
      </div>

      {/* Template Cards */}
      <div className="grid grid-cols-3 gap-4">
        {templates.map(template => {
          const Icon = template.icon;
          const isSelected = formData.template === template.id;
          
          return (
            <div
              key={template.id}
              className={cn(
                "relative p-5 border-2 rounded-xl cursor-pointer transition-all",
                isSelected
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-muted hover:border-muted-foreground/50 hover:shadow-sm"
              )}
              onClick={() => updateFormData('template', template.id)}
            >
              {/* Recommended Badge */}
              {template.recommended && (
                <Badge className="absolute -top-2.5 left-4 gap-1">
                  <Sparkles className="w-3 h-3" />
                  推荐
                </Badge>
              )}

              {/* Selection Indicator */}
              <div className={cn(
                "absolute top-4 right-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                isSelected 
                  ? "border-primary bg-primary" 
                  : "border-muted-foreground/30"
              )}>
                {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>

              {/* Icon & Title */}
              <div className="flex items-center gap-3 mb-4 mt-2">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  isSelected ? "bg-primary/20" : "bg-muted"
                )}>
                  <Icon className={cn(
                    "w-5 h-5",
                    isSelected ? "text-primary" : "text-muted-foreground"
                  )} />
                </div>
                <span className="font-semibold">{template.name}</span>
              </div>

              {/* Scenario */}
              <p className="text-sm text-muted-foreground mb-4">
                {template.scenario}
              </p>

              {/* Meta Info */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <HelpCircle className="w-4 h-4" />
                  <span>{template.questions}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{template.duration}</span>
                </div>
              </div>

              {/* Features */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-muted-foreground mb-2">包含内容：</p>
                <div className="flex flex-wrap gap-1">
                  {template.features.map(feature => (
                    <Badge key={feature} variant="secondary" className="text-xs font-normal">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Preview Button */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full mt-4 gap-1"
                onClick={(e) => {
                  e.stopPropagation();
                  // Preview logic
                }}
              >
                <Eye className="w-4 h-4" />
                预览模板内容
              </Button>
            </div>
          );
        })}
      </div>

      {/* Footer Hint */}
      <div className="text-center text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg">
        💡 模板选择后可在项目中随时编辑调整，不影响已发送的邀约
      </div>
    </div>
  );
}
