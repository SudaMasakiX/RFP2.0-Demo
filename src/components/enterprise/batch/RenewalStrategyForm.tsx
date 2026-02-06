import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Settings2, 
  Zap, 
  CheckCircle2,
  Info
} from 'lucide-react';
import { RenewalStrategy } from '@/types/batch';

interface RenewalStrategyFormProps {
  strategy: RenewalStrategy;
  onChange: (strategy: RenewalStrategy) => void;
}

const allowedChangeOptions = [
  { id: 'price_increase', label: '价格上调', description: '允许酒店提出价格上调' },
  { id: 'price_decrease', label: '价格下调', description: '允许酒店主动降价' },
  { id: 'breakfast_change', label: '早餐变更', description: '早餐政策可调整' },
  { id: 'season_adjust', label: '季节调整', description: '淡旺季时间可调整' },
  { id: 'blackout_change', label: '封锁日变更', description: '封锁日期可调整' },
];

const autoApprovalRuleOptions = [
  { id: 'same_price', label: '价格不变自动通过', description: '续约价格与去年一致' },
  { id: 'price_down', label: '降价自动通过', description: '价格下调直接通过' },
  { id: 'high_compliance', label: '高合规自动通过', description: '去年合规评分≥90分' },
  { id: 'low_volume', label: '低消耗快速通过', description: '去年间夜数<100' },
];

const autoApprovalFieldOptions = [
  { id: 'season_dates', label: '季节日期' },
  { id: 'blackout_dates', label: '封锁日期' },
  { id: 'validity_period', label: '有效期' },
  { id: 'contact_info', label: '联系人信息' },
];

export function RenewalStrategyForm({ strategy, onChange }: RenewalStrategyFormProps) {
  const toggleChange = (id: string) => {
    const newChanges = strategy.allowedChanges.includes(id)
      ? strategy.allowedChanges.filter(c => c !== id)
      : [...strategy.allowedChanges, id];
    onChange({ ...strategy, allowedChanges: newChanges });
  };

  const toggleRule = (id: string) => {
    const newRules = strategy.autoApprovalRules.includes(id)
      ? strategy.autoApprovalRules.filter(r => r !== id)
      : [...strategy.autoApprovalRules, id];
    onChange({ ...strategy, autoApprovalRules: newRules });
  };

  const toggleField = (id: string) => {
    const newFields = strategy.autoApprovalFields.includes(id)
      ? strategy.autoApprovalFields.filter(f => f !== id)
      : [...strategy.autoApprovalFields, id];
    onChange({ ...strategy, autoApprovalFields: newFields });
  };

  return (
    <div className="space-y-6">
      {/* Renegotiation Threshold */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            重新议价阈值
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            当酒店提出的价格涨幅超过此阈值时，将触发重新议价流程
          </p>
          <div className="flex items-center gap-4">
            <Slider
              value={[strategy.renegotiationThreshold]}
              onValueChange={([value]) => onChange({ ...strategy, renegotiationThreshold: value })}
              max={30}
              min={0}
              step={1}
              className="flex-1"
            />
            <div className="w-20 text-right">
              <span className="text-2xl font-bold">{strategy.renegotiationThreshold}</span>
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg text-sm">
            <Info className="w-4 h-4 inline mr-2 text-muted-foreground" />
            价格涨幅在 {strategy.renegotiationThreshold}% 以内将直接进入审批流程
          </div>
        </CardContent>
      </Card>

      {/* Allowed Changes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Settings2 className="w-4 h-4" />
            允许变更范围
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {allowedChangeOptions.map((option) => (
              <div
                key={option.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  strategy.allowedChanges.includes(option.id)
                    ? 'border-primary bg-primary/5'
                    : 'hover:border-muted-foreground/30'
                }`}
                onClick={() => toggleChange(option.id)}
              >
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={strategy.allowedChanges.includes(option.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="text-sm font-medium">{option.label}</p>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Auto Approval Rules */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            免审规则（快速续签条件）
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {autoApprovalRuleOptions.map((option) => (
              <div
                key={option.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  strategy.autoApprovalRules.includes(option.id)
                    ? 'border-primary bg-primary/5'
                    : 'hover:border-muted-foreground/30'
                }`}
                onClick={() => toggleRule(option.id)}
              >
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={strategy.autoApprovalRules.includes(option.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="text-sm font-medium">{option.label}</p>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <p className="text-sm font-medium mb-3">免审字段清单</p>
            <div className="flex flex-wrap gap-2">
              {autoApprovalFieldOptions.map((field) => (
                <Badge
                  key={field.id}
                  variant={strategy.autoApprovalFields.includes(field.id) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleField(field.id)}
                >
                  {strategy.autoApprovalFields.includes(field.id) && (
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                  )}
                  {field.label}
                </Badge>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              选中的字段变更将自动通过，无需审批
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
