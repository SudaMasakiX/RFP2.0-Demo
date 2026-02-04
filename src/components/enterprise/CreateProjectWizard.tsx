import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { 
  FileText, 
  Users, 
  Settings2, 
  MapPin, 
  Calendar,
  Check,
  ChevronRight,
  ChevronLeft,
  Building2,
  Sparkles,
  Upload,
  Target
} from 'lucide-react';

interface CreateProjectWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  { id: 1, title: '项目信息与角色', icon: FileText },
  { id: 2, title: '规则与模板', icon: Settings2 },
  { id: 3, title: '酒店范围圈定', icon: MapPin },
  { id: 4, title: '节奏确认', icon: Calendar },
];

const projectTemplates = [
  { id: 'standard', name: '标准新签模板', description: '适用于常规企业协议新签流程' },
  { id: 'fast', name: '快速签约模板', description: '简化流程，适用于小规模项目' },
  { id: 'enterprise', name: '大企业定制模板', description: '适用于500+酒店的大型项目' },
];

const redlineRules = [
  { id: 'price', name: '价格红线', description: '不得高于市场价120%' },
  { id: 'lra', name: 'LRA保障', description: '必须提供最低房价保障' },
  { id: 'cancel', name: '取消政策', description: '必须支持18:00前免费取消' },
  { id: 'breakfast', name: '早餐政策', description: '协议价必须含早' },
];

export function CreateProjectWizard({ open, onOpenChange }: CreateProjectWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    projectName: '',
    year: '2026',
    budget: '',
    description: '',
    owner: '',
    reviewer: '',
    approver: '',
    // Step 2
    template: '',
    weightStrategy: 'balanced',
    selectedRedlines: ['price', 'lra'],
    // Step 3
    hotelSource: 'poi',
    poiList: [] as string[],
    radius: '3',
    waveEnabled: false,
    // Step 4
    inviteDeadline: '',
    quoteDeadline: '',
    evalWindow: '',
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleRedline = (id: string) => {
    setFormData(prev => ({
      ...prev,
      selectedRedlines: prev.selectedRedlines.includes(id)
        ? prev.selectedRedlines.filter(r => r !== id)
        : [...prev.selectedRedlines, id]
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    console.log('Project created:', formData);
    onOpenChange(false);
    setCurrentStep(1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl">新建签约项目</DialogTitle>
        </DialogHeader>

        {/* Stepper */}
        <div className="flex items-center justify-between px-2 py-4 border-b">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                  currentStep === step.id
                    ? "bg-primary text-primary-foreground"
                    : currentStep > step.id
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                )}>
                  {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <span className={cn(
                  "text-sm font-medium hidden sm:block",
                  currentStep === step.id ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <ChevronRight className="w-4 h-4 mx-3 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto py-4 px-1">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>项目名称 <span className="text-destructive">*</span></Label>
                  <Input 
                    placeholder="如：2026年度酒店协议新签项目"
                    value={formData.projectName}
                    onChange={e => updateFormData('projectName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>协议年度 <span className="text-destructive">*</span></Label>
                  <Select value={formData.year} onValueChange={v => updateFormData('year', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">2025年</SelectItem>
                      <SelectItem value="2026">2026年</SelectItem>
                      <SelectItem value="2027">2027年</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>预算金额（可选）</Label>
                  <Input 
                    placeholder="预估年度协议金额"
                    value={formData.budget}
                    onChange={e => updateFormData('budget', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>项目负责人 <span className="text-destructive">*</span></Label>
                  <Select value={formData.owner} onValueChange={v => updateFormData('owner', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择负责人" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zhang">张三（采购经理）</SelectItem>
                      <SelectItem value="li">李四（采购主管）</SelectItem>
                      <SelectItem value="wang">王五（行政总监）</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>项目说明</Label>
                <Textarea 
                  placeholder="描述项目背景、目标等信息..."
                  className="h-20"
                  value={formData.description}
                  onChange={e => updateFormData('description', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>评标人</Label>
                  <Select value={formData.reviewer} onValueChange={v => updateFormData('reviewer', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择评标人（可后补）" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zhang">张三</SelectItem>
                      <SelectItem value="li">李四</SelectItem>
                      <SelectItem value="wang">王五</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>审批人</Label>
                  <Select value={formData.approver} onValueChange={v => updateFormData('approver', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择审批人（可后补）" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cfo">CFO</SelectItem>
                      <SelectItem value="ceo">CEO</SelectItem>
                      <SelectItem value="admin">行政总监</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">选择项目模板</Label>
                <p className="text-sm text-muted-foreground">模板将预设权重策略和红线规则，您可在下方微调</p>
                <div className="grid gap-3">
                  {projectTemplates.map(template => (
                    <div
                      key={template.id}
                      className={cn(
                        "p-4 border rounded-lg cursor-pointer transition-all",
                        formData.template === template.id
                          ? "border-primary bg-primary/5"
                          : "hover:border-primary/50"
                      )}
                      onClick={() => updateFormData('template', template.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center",
                            formData.template === template.id ? "bg-primary/10" : "bg-muted"
                          )}>
                            <Sparkles className={cn(
                              "w-5 h-5",
                              formData.template === template.id ? "text-primary" : "text-muted-foreground"
                            )} />
                          </div>
                          <div>
                            <p className="font-medium">{template.name}</p>
                            <p className="text-sm text-muted-foreground">{template.description}</p>
                          </div>
                        </div>
                        {formData.template === template.id && (
                          <Check className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">权重策略</Label>
                <Select value={formData.weightStrategy} onValueChange={v => updateFormData('weightStrategy', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">价格优先（价格60% 服务25% 设施15%）</SelectItem>
                    <SelectItem value="balanced">均衡策略（价格40% 服务35% 设施25%）</SelectItem>
                    <SelectItem value="service">服务优先（价格30% 服务50% 设施20%）</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">红线规则包</Label>
                <p className="text-sm text-muted-foreground">红线规则将在项目周期内锁定，不可变更</p>
                <div className="grid grid-cols-2 gap-3">
                  {redlineRules.map(rule => (
                    <div
                      key={rule.id}
                      className={cn(
                        "p-3 border rounded-lg cursor-pointer transition-all",
                        formData.selectedRedlines.includes(rule.id)
                          ? "border-destructive/50 bg-destructive/5"
                          : "hover:border-muted-foreground/50"
                      )}
                      onClick={() => toggleRedline(rule.id)}
                    >
                      <div className="flex items-start gap-2">
                        <Checkbox 
                          checked={formData.selectedRedlines.includes(rule.id)}
                          className="mt-0.5"
                        />
                        <div>
                          <p className="text-sm font-medium">{rule.name}</p>
                          <p className="text-xs text-muted-foreground">{rule.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">酒店来源方式</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'poi', label: 'POI热力推荐', icon: Target, desc: '基于出行地点智能推荐' },
                    { id: 'upload', label: '上传名单', icon: Upload, desc: '导入Excel酒店清单' },
                    { id: 'history', label: '历史项目复用', icon: Building2, desc: '沿用往期签约酒店' },
                  ].map(source => (
                    <div
                      key={source.id}
                      className={cn(
                        "p-4 border rounded-lg cursor-pointer transition-all text-center",
                        formData.hotelSource === source.id
                          ? "border-primary bg-primary/5"
                          : "hover:border-primary/50"
                      )}
                      onClick={() => updateFormData('hotelSource', source.id)}
                    >
                      <source.icon className={cn(
                        "w-8 h-8 mx-auto mb-2",
                        formData.hotelSource === source.id ? "text-primary" : "text-muted-foreground"
                      )} />
                      <p className="font-medium text-sm">{source.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{source.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {formData.hotelSource === 'poi' && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg border border-dashed">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-medium">企业出行关键地点</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">北京国贸CBD</Badge>
                      <Badge variant="secondary">上海陆家嘴</Badge>
                      <Badge variant="secondary">深圳南山科技园</Badge>
                      <Button variant="outline" size="sm" className="h-6">
                        + 添加POI
                      </Button>
                    </div>
                    <div className="flex items-center gap-4">
                      <Label className="text-sm">搜索半径</Label>
                      <Select value={formData.radius} onValueChange={v => updateFormData('radius', v)}>
                        <SelectTrigger className="w-32 h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1公里</SelectItem>
                          <SelectItem value="3">3公里</SelectItem>
                          <SelectItem value="5">5公里</SelectItem>
                          <SelectItem value="10">10公里</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">推荐酒店预览</span>
                      <Badge>共 156 家</Badge>
                    </div>
                    <div className="h-32 bg-muted rounded flex items-center justify-center text-muted-foreground text-sm">
                      [热力地图区域 - 显示POI周边酒店分布]
                    </div>
                  </div>
                </div>
              )}

              {formData.hotelSource === 'upload' && (
                <div className="p-8 border-2 border-dashed rounded-lg text-center">
                  <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                  <p className="font-medium">拖拽或点击上传酒店名单</p>
                  <p className="text-sm text-muted-foreground mt-1">支持 Excel、CSV 格式</p>
                  <Button variant="outline" className="mt-4">选择文件</Button>
                </div>
              )}

              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                <Checkbox 
                  checked={formData.waveEnabled}
                  onCheckedChange={v => updateFormData('waveEnabled', v)}
                />
                <div>
                  <p className="text-sm font-medium">按 Wave 拆分批次</p>
                  <p className="text-xs text-muted-foreground">按城市/品牌/优先级分批次推进</p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="font-medium text-primary">智能建议时间节点</span>
                </div>
                <p className="text-sm text-muted-foreground">基于酒店数量和项目类型，系统推荐以下时间安排</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>邀约截止日期</Label>
                    <Input 
                      type="date" 
                      value={formData.inviteDeadline}
                      onChange={e => updateFormData('inviteDeadline', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">建议：立项后7天内</p>
                  </div>
                  <div className="space-y-2">
                    <Label>报价截止日期</Label>
                    <Input 
                      type="date"
                      value={formData.quoteDeadline}
                      onChange={e => updateFormData('quoteDeadline', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">建议：邀约后14天</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>评标窗口期</Label>
                  <Input 
                    type="date"
                    value={formData.evalWindow}
                    onChange={e => updateFormData('evalWindow', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">建议：报价截止后7天内完成定标</p>
                </div>
              </div>

              <div className="p-4 border rounded-lg space-y-3">
                <p className="font-medium">项目摘要</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">项目名称</span>
                    <span>{formData.projectName || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">协议年度</span>
                    <span>{formData.year}年</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">项目模板</span>
                    <span>{projectTemplates.find(t => t.id === formData.template)?.name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">酒店数量</span>
                    <span>约 156 家</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">红线规则</span>
                    <span>{formData.selectedRedlines.length} 项</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">负责人</span>
                    <span>{formData.owner ? '已设置' : '待设置'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button 
            variant="outline" 
            onClick={handlePrev}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            上一步
          </Button>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            {currentStep < 4 ? (
              <Button onClick={handleNext}>
                下一步
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                <Check className="w-4 h-4 mr-1" />
                提交立项
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
