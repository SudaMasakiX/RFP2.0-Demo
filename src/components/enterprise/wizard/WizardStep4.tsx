import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { 
  CheckCircle2,
  FileText,
  Zap,
  Settings,
  Lock,
  Scale,
  Utensils,
  ShieldCheck,
  CreditCard,
  ClipboardCheck,
  MessageSquare,
  Sparkles,
  HelpCircle,
  Clock,
  Info,
  User,
  BedDouble,
  CalendarX,
  Globe,
  FileSignature,
  Hash
} from 'lucide-react';

interface WizardStep4Props {
  formData: {
    projectName: string;
    year: string;
    description: string;
    template: string;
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

const templateInfo: Record<string, { name: string; icon: any; questions: string; duration: string; features: string[] }> = {
  quick: {
    name: '快速版模板',
    icon: Zap,
    questions: '约 8 道核心问题',
    duration: '酒店预计 3 分钟完成',
    features: ['基础房型与价格', '早餐政策', 'LRA承诺'],
  },
  professional: {
    name: '专业版模板',
    icon: FileText,
    questions: '约 20 道标准问题',
    duration: '酒店预计 10 分钟完成',
    features: ['完整房型矩阵', '服务承诺', '取消政策', '设施评分', '合规条款'],
  },
  custom: {
    name: '自定义模板',
    icon: Settings,
    questions: '自定义题量',
    duration: '视配置而定',
    features: ['完全自定义问题', '自定义评分规则', '导入历史模板'],
  },
};

const redlineRules = [
  { field: 'redlineBreakfast', name: '必须含早餐', icon: Utensils },
  { field: 'redlineLRA', name: '必须 LRA', icon: ShieldCheck },
  { field: 'redlineNoDeposit', name: '免担保入住', icon: CreditCard },
];

const quickQuestions = [
  { no: 1, title: '酒店联系人信息', icon: User, type: '填写', required: true },
  { no: 2, title: '协议房型与价格', icon: BedDouble, type: '表格', required: true },
  { no: 3, title: '早餐政策', icon: Utensils, type: '单选+填写', required: true },
  { no: 4, title: 'LRA 最低价保障', icon: ShieldCheck, type: '单选', required: true },
  { no: 5, title: '付款与结算方式', icon: CreditCard, type: '多选', required: true },
  { no: 6, title: '取消与 No-Show 政策', icon: CalendarX, type: '填写', required: true },
  { no: 7, title: '预订渠道与方式', icon: Globe, type: '多选', required: false },
  { no: 8, title: '补充条款与备注', icon: FileSignature, type: '文本', required: false },
];

export function WizardStep4({ formData }: WizardStep4Props) {
  const template = templateInfo[formData.template] || templateInfo.quick;
  const TemplateIcon = template.icon;
  const projectCode = `PRJ-${formData.year}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;

  const enabledRedlines = redlineRules.filter(r => formData[r.field as keyof typeof formData]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="font-medium text-primary">请确认以下项目信息无误后点击「创建项目」</p>
          <p className="text-sm text-muted-foreground mt-1">创建后仍可在项目详情中修改配置</p>
        </div>
      </div>

      {/* Section 1: Basic Info */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="font-semibold">项目基础信息</span>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目名称</span>
              <span className="font-medium truncate max-w-[60%] text-right">
                {formData.projectName || '未命名项目'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目年度</span>
              <span>{formData.year}年</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目编号</span>
              <span className="font-mono text-muted-foreground">{projectCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目负责人</span>
              <span>张三（当前用户）</span>
            </div>
            {formData.description && (
              <div className="col-span-2 pt-2 border-t">
                <span className="text-muted-foreground">项目简介：</span>
                <span className="ml-2">{formData.description}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section 2: Template Detail with Questions */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="font-semibold">报价模板</span>
        </div>
        <div className="p-4 border rounded-lg bg-card space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TemplateIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold">{template.name}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1"><HelpCircle className="w-3 h-3" />{template.questions}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{template.duration}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {template.features.map(f => (
              <Badge key={f} variant="secondary" className="text-xs font-normal">{f}</Badge>
            ))}
          </div>

          {/* Question List Preview */}
          {formData.template === 'quick' && (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">问卷题目预览：</p>
                {quickQuestions.map(q => {
                  const QIcon = q.icon;
                  return (
                    <div key={q.no} className="flex items-center gap-2 text-sm py-1.5 px-2 rounded hover:bg-muted/50">
                      <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary shrink-0">{q.no}</span>
                      <QIcon className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span className="flex-1">{q.title}</span>
                      {q.required ? (
                        <Badge variant="destructive" className="text-[10px] px-1.5 py-0">必填</Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">选填</Badge>
                      )}
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">{q.type}</Badge>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Section 3: Rules & Weights */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="font-semibold">规则与评标</span>
        </div>
        <div className="p-4 border rounded-lg bg-card space-y-4">
          {/* Redlines */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-destructive" />
              <span className="text-sm font-medium">红线规则</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {enabledRedlines.length > 0 ? enabledRedlines.map(r => {
                const Icon = r.icon;
                return (
                  <Badge key={r.field} variant="outline" className="gap-1 bg-destructive/5 text-destructive border-destructive/20">
                    <Icon className="w-3 h-3" />
                    {r.name}
                  </Badge>
                );
              }) : (
                <span className="text-sm text-muted-foreground">未设置红线规则</span>
              )}
            </div>
          </div>

          <Separator />

          {/* Weights */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Scale className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">评标权重</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">价格</span>
                <span className="font-semibold">{formData.weightPrice}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-muted-foreground">服务</span>
                <span className="font-semibold">{formData.weightService}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-muted-foreground">设施</span>
                <span className="font-semibold">{formData.weightFacility}%</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Approval & Negotiation */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">内部审批</span>
              <Badge variant={formData.requireApproval ? "default" : "secondary"} className="text-xs">
                {formData.requireApproval ? '需要' : '不需要'}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">允许议价</span>
              <Badge variant={formData.allowNegotiation ? "default" : "secondary"} className="text-xs">
                {formData.allowNegotiation ? '允许' : '不允许'}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Final Prompt */}
      <div className="text-center p-4 bg-muted/50 rounded-lg space-y-2">
        <p className="text-sm font-medium flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          创建后项目将进入「准备邀约」状态，可继续添加酒店并发送邀约
        </p>
      </div>
    </div>
  );
}
