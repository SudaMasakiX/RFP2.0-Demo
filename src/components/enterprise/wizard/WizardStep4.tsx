import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Check, 
  Building2, 
  FileText, 
  MapPin, 
  Users,
  Calendar,
  Lock,
  Rocket,
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface WizardStep4Props {
  formData: {
    projectName: string;
    year: string;
    projectType: string;
    template: string;
    weightStrategy: string;
    selectedRedlines: string[];
    hotelSource: string;
    inviteDeadline: string;
    quoteDeadline: string;
  };
}

const projectTypeLabels: Record<string, string> = {
  new: '新签项目',
  renewal: '续签项目',
  managed: '托管上架'
};

const templateLabels: Record<string, string> = {
  recommended: '系统推荐方案',
  history: '沿用历史模板',
  blank: '自定义配置'
};

const weightLabels: Record<string, string> = {
  balanced: '均衡推荐',
  price: '成本优先',
  service: '服务优先'
};

const redlineLabels: Record<string, string> = {
  lra: 'LRA 最低价保障',
  breakfast: '含早餐',
  cancel: '18:00前免费取消',
  price_cap: '价格上限120%'
};

export function WizardStep4({ formData }: WizardStep4Props) {
  // Calculate date from today
  const today = new Date();
  const suggestedInvite = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const suggestedQuote = new Date(today.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const inviteDate = formData.inviteDeadline || suggestedInvite;
  const quoteDate = formData.quoteDeadline || suggestedQuote;

  return (
    <div className="space-y-6">
      {/* Summary Header */}
      <div className="text-center pb-4 border-b">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
          <Rocket className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">确认并启动项目</h3>
        <p className="text-sm text-muted-foreground mt-1">
          请确认以下信息，启动后规则将被锁定
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Project Info */}
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">项目信息</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目名称</span>
              <span className="font-medium text-right max-w-[60%] truncate">
                {formData.projectName || '未命名项目'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目年度</span>
              <span>{formData.year}年</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">项目类型</span>
              <span>{projectTypeLabels[formData.projectType] || '新签项目'}</span>
            </div>
          </div>
        </div>

        {/* Rules */}
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">规则配置</span>
            <Lock className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">报价模板</span>
              <span>{templateLabels[formData.template] || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">评标权重</span>
              <span>{weightLabels[formData.weightStrategy] || '-'}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-muted-foreground">红线规则</span>
              <span className="text-right">{formData.selectedRedlines.length} 项已启用</span>
            </div>
          </div>
        </div>

        {/* Hotels */}
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">酒店范围</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">选择方式</span>
              <span>
                {formData.hotelSource === 'poi' ? 'POI智能推荐' :
                 formData.hotelSource === 'upload' ? '上传名单' : '历史复用'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">酒店数量</span>
              <span className="font-medium">约 156 家</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">待补齐</span>
              <Badge variant="outline" className="text-amber-600 border-amber-300">14 家</Badge>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">时间节点</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">邀约截止</span>
              <span>{inviteDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">报价截止</span>
              <span>{quoteDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Redlines Summary */}
      {formData.selectedRedlines.length > 0 && (
        <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
          <div className="flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-destructive" />
            <span className="font-medium text-sm text-destructive">已锁定的红线规则</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.selectedRedlines.map(id => (
              <Badge key={id} variant="outline" className="border-destructive/30 text-destructive">
                {redlineLabels[id] || id}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Action Preview */}
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="font-medium text-primary">系统将执行以下动作</span>
        </div>
        <div className="space-y-3">
          {[
            { icon: Check, text: '生成项目快照 #INIT，锁定规则版本' },
            { icon: Users, text: '差旅公司开始准入校验与资料预检' },
            { icon: MapPin, text: '按批次触达酒店发送邀约通知' },
            { icon: ArrowRight, text: '您将进入项目看板，实时跟踪进度' },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-3.5 h-3.5 text-primary" />
              </div>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Final Warning */}
      <div className="text-center text-sm text-muted-foreground">
        <Lock className="w-4 h-4 inline mr-1" />
        启动后，红线规则与评标权重将在项目周期内锁定
      </div>
    </div>
  );
}
