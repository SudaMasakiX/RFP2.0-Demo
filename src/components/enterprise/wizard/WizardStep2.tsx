import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { 
  Check, 
  Zap,
  FileText,
  Settings,
  Eye,
  Clock,
  HelpCircle,
  Sparkles,
  User,
  BedDouble,
  Utensils,
  ShieldCheck,
  CreditCard,
  CalendarX,
  Globe,
  FileSignature,
  Hash
} from 'lucide-react';

interface WizardStep2Props {
  formData: {
    template: string;
  };
  updateFormData: (field: string, value: any) => void;
}

// 快速版模板 8 道题
const quickTemplateQuestions = [
  {
    no: 1,
    title: '酒店联系人信息',
    icon: User,
    type: '填写',
    required: true,
    description: '填写协议对接人姓名、职位、手机号、邮箱',
    fields: ['联系人姓名', '职位', '手机号', '邮箱'],
  },
  {
    no: 2,
    title: '协议房型与价格',
    icon: BedDouble,
    type: '表格',
    required: true,
    description: '填写每个房型在各Season的协议价（含税/不含税），支持多房型',
    fields: ['房型名称', '旺季价', '淡季价', '寒假价', '暑假价', '含税方式'],
  },
  {
    no: 3,
    title: '早餐政策',
    icon: Utensils,
    type: '单选 + 填写',
    required: true,
    description: '协议价是否含早？含几份？如不含，单独购买价格是多少？',
    fields: ['是否含早', '含早份数', '单独早餐价格'],
  },
  {
    no: 4,
    title: 'LRA 最低价保障',
    icon: ShieldCheck,
    type: '单选',
    required: true,
    description: '是否承诺协议价为该酒店同期对外最优可售价格（Last Room Availability）？',
    fields: ['是否承诺LRA'],
  },
  {
    no: 5,
    title: '付款与结算方式',
    icon: CreditCard,
    type: '多选',
    required: true,
    description: '支持的付款方式及结算周期，如月结、预付、担保等',
    fields: ['付款方式', '结算周期', '是否需要担保'],
  },
  {
    no: 6,
    title: '取消与 No-Show 政策',
    icon: CalendarX,
    type: '填写',
    required: true,
    description: '免费取消截止时间、逾期取消扣费比例、No-Show处理规则',
    fields: ['免费取消截止时间', '逾期取消扣费', 'No-Show扣费'],
  },
  {
    no: 7,
    title: '预订渠道与方式',
    icon: Globe,
    type: '多选',
    required: false,
    description: '酒店支持的预订渠道，如GDS、官网、邮件、电话、TMC平台等',
    fields: ['GDS', '酒店官网', '邮件/电话', 'TMC平台', 'OTA转协议'],
  },
  {
    no: 8,
    title: '补充条款与备注',
    icon: FileSignature,
    type: '文本',
    required: false,
    description: '其他需要说明的特殊条款、优惠政策、黑日期等补充信息',
    fields: ['补充条款'],
  },
];

const templates = [
  { 
    id: 'quick', 
    name: '快速版模板', 
    icon: Zap,
    scenario: '适合价格优先、追求效率的项目',
    questions: '8 道核心问题',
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
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState('');

  const handlePreview = (templateId: string) => {
    setPreviewTemplateId(templateId);
    setPreviewOpen(true);
  };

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
                  handlePreview(template.id);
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

      {/* Template Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              快速版模板 — 8 道核心问题
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              以下为酒店需要填写的报价问卷内容，预计 3 分钟完成
            </p>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {quickTemplateQuestions.map((q, idx) => {
              const Icon = q.icon;
              return (
                <div key={q.no} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="flex items-start gap-3">
                    {/* Question Number */}
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-primary">{q.no}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Title Row */}
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="font-medium">{q.title}</span>
                        {q.required ? (
                          <Badge variant="destructive" className="text-[10px] px-1.5 py-0">必填</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">选填</Badge>
                        )}
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 ml-auto">{q.type}</Badge>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground mb-2">{q.description}</p>

                      {/* Fields */}
                      <div className="flex flex-wrap gap-1">
                        {q.fields.map(f => (
                          <Badge key={f} variant="secondary" className="text-xs font-normal gap-1">
                            <Hash className="w-2.5 h-2.5" />
                            {f}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Separator className="my-2" />

          <div className="flex items-center justify-between text-sm text-muted-foreground p-3 bg-muted/50 rounded-lg">
            <span>共 {quickTemplateQuestions.length} 题 · 必填 {quickTemplateQuestions.filter(q => q.required).length} 题 · 选填 {quickTemplateQuestions.filter(q => !q.required).length} 题</span>
            <Badge variant="outline" className="gap-1">
              <Clock className="w-3 h-3" />
              预计 3 分钟
            </Badge>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
