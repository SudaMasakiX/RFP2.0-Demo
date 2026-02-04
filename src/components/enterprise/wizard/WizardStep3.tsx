import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Lock,
  AlertTriangle,
  ShieldCheck,
  Utensils,
  CreditCard,
  Scale,
  MessageSquare,
  ClipboardCheck,
  Info
} from 'lucide-react';

interface WizardStep3Props {
  formData: {
    redlineBreakfast: boolean;
    redlineLRA: boolean;
    redlineNoDeposit: boolean;
    weightPrice: number;
    weightService: number;
    weightFacility: number;
    requireApproval: boolean;
    allowNegotiation: boolean;
  };
  updateFormData: (field: string, value: any) => void;
}

const redlineRules = [
  { 
    id: 'breakfast', 
    field: 'redlineBreakfast',
    name: '必须含早餐', 
    description: '协议价必须包含每日早餐',
    icon: Utensils
  },
  { 
    id: 'lra', 
    field: 'redlineLRA',
    name: '必须 LRA', 
    description: '最低价保障，协议价为该酒店最优价',
    icon: ShieldCheck
  },
  { 
    id: 'noDeposit', 
    field: 'redlineNoDeposit',
    name: '免担保入住', 
    description: '无需信用卡担保即可办理入住',
    icon: CreditCard
  },
];

export function WizardStep3({ formData, updateFormData }: WizardStep3Props) {
  // Calculate total weight
  const totalWeight = formData.weightPrice + formData.weightService + formData.weightFacility;

  // Handle weight change while keeping total at 100
  const handleWeightChange = (field: string, newValue: number) => {
    const oldValue = formData[field as keyof typeof formData] as number;
    const diff = newValue - oldValue;
    
    // Adjust other weights proportionally
    if (field === 'weightPrice') {
      const remaining = 100 - newValue;
      const oldOtherTotal = formData.weightService + formData.weightFacility;
      if (oldOtherTotal > 0) {
        const ratio = remaining / oldOtherTotal;
        updateFormData('weightPrice', newValue);
        updateFormData('weightService', Math.round(formData.weightService * ratio));
        updateFormData('weightFacility', 100 - newValue - Math.round(formData.weightService * ratio));
      }
    } else if (field === 'weightService') {
      const remaining = 100 - newValue;
      const oldOtherTotal = formData.weightPrice + formData.weightFacility;
      if (oldOtherTotal > 0) {
        const ratio = remaining / oldOtherTotal;
        updateFormData('weightService', newValue);
        updateFormData('weightPrice', Math.round(formData.weightPrice * ratio));
        updateFormData('weightFacility', 100 - newValue - Math.round(formData.weightPrice * ratio));
      }
    } else {
      const remaining = 100 - newValue;
      const oldOtherTotal = formData.weightPrice + formData.weightService;
      if (oldOtherTotal > 0) {
        const ratio = remaining / oldOtherTotal;
        updateFormData('weightFacility', newValue);
        updateFormData('weightPrice', Math.round(formData.weightPrice * ratio));
        updateFormData('weightService', 100 - newValue - Math.round(formData.weightPrice * ratio));
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Section 1: Red Line Rules */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-destructive" />
          <Label className="text-base font-semibold">红线规则（必选）</Label>
        </div>
        
        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>红线规则为硬性条件，不满足将无法中标</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {redlineRules.map(rule => {
            const Icon = rule.icon;
            const isEnabled = formData[rule.field as keyof typeof formData] as boolean;
            
            return (
              <div
                key={rule.id}
                className={cn(
                  "p-4 border rounded-lg transition-all cursor-pointer",
                  isEnabled
                    ? "border-destructive/50 bg-destructive/5"
                    : "border-muted hover:border-muted-foreground/50"
                )}
                onClick={() => updateFormData(rule.field, !isEnabled)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    isEnabled ? "bg-destructive/10" : "bg-muted"
                  )}>
                    <Icon className={cn(
                      "w-5 h-5",
                      isEnabled ? "text-destructive" : "text-muted-foreground"
                    )} />
                  </div>
                  <Switch 
                    checked={isEnabled}
                    onCheckedChange={(checked) => updateFormData(rule.field, checked)}
                  />
                </div>
                <p className="font-medium text-sm">{rule.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{rule.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Evaluation Weights */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            <Label className="text-base font-semibold">评标权重（可调）</Label>
          </div>
          <Badge variant="outline" className="text-xs">
            权重仅影响排序，不影响酒店填写体验
          </Badge>
        </div>

        <div className="p-5 border rounded-lg bg-card space-y-6">
          {/* Price Weight */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">价格权重</Label>
              <span className="text-sm font-semibold text-primary">{formData.weightPrice}%</span>
            </div>
            <Slider
              value={[formData.weightPrice]}
              onValueChange={([value]) => handleWeightChange('weightPrice', value)}
              max={80}
              min={10}
              step={5}
              className="w-full"
            />
          </div>

          {/* Service Weight */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">服务权重</Label>
              <span className="text-sm font-semibold text-primary">{formData.weightService}%</span>
            </div>
            <Slider
              value={[formData.weightService]}
              onValueChange={([value]) => handleWeightChange('weightService', value)}
              max={80}
              min={10}
              step={5}
              className="w-full"
            />
          </div>

          {/* Facility Weight */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">设施/覆盖权重</Label>
              <span className="text-sm font-semibold text-primary">{formData.weightFacility}%</span>
            </div>
            <Slider
              value={[formData.weightFacility]}
              onValueChange={([value]) => handleWeightChange('weightFacility', value)}
              max={80}
              min={10}
              step={5}
              className="w-full"
            />
          </div>

          {/* Total */}
          <div className="pt-3 border-t flex items-center justify-between text-sm">
            <span className="text-muted-foreground">总计</span>
            <span className={cn(
              "font-semibold",
              totalWeight === 100 ? "text-green-600" : "text-destructive"
            )}>
              {totalWeight}%
            </span>
          </div>
        </div>
      </div>

      {/* Section 3: Approval & Negotiation */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="w-5 h-5 text-muted-foreground" />
          <Label className="text-base font-semibold">审批与议价（简化）</Label>
        </div>

        <div className="flex items-start gap-2 p-3 bg-muted/50 border rounded-lg text-sm text-muted-foreground">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>已预设默认值，可直接进入下一步，后续也可修改</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Internal Approval */}
          <div className="p-4 border rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">需要内部审批</p>
                <p className="text-xs text-muted-foreground">中标结果需内部审批流程</p>
              </div>
            </div>
            <Switch 
              checked={formData.requireApproval}
              onCheckedChange={(checked) => updateFormData('requireApproval', checked)}
            />
          </div>

          {/* Allow Negotiation */}
          <div className="p-4 border rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">允许议价</p>
                <p className="text-xs text-muted-foreground">酒店可发起价格协商</p>
              </div>
            </div>
            <Switch 
              checked={formData.allowNegotiation}
              onCheckedChange={(checked) => updateFormData('allowNegotiation', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
