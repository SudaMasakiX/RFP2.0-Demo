import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { 
  Upload, 
  Target, 
  Building2, 
  MapPin,
  AlertTriangle,
  Check,
  Users,
  Calendar,
  Info,
  FileSpreadsheet,
  Sparkles
} from 'lucide-react';

interface WizardStep3Props {
  formData: {
    hotelSource: string;
    radius: string;
    inviteDeadline: string;
    quoteDeadline: string;
  };
  updateFormData: (field: string, value: any) => void;
}

const hotelSources = [
  { 
    id: 'poi', 
    label: 'POI 智能推荐', 
    icon: Target, 
    desc: '基于出行热点自动推荐',
    recommended: true
  },
  { 
    id: 'upload', 
    label: '上传酒店名单', 
    icon: Upload, 
    desc: '导入Excel/CSV酒店清单'
  },
  { 
    id: 'history', 
    label: '历史项目复用', 
    icon: Building2, 
    desc: '沿用往期签约酒店'
  },
];

// Mock data for demonstration
const mockPOIs = [
  { name: '北京国贸CBD', hotels: 45 },
  { name: '上海陆家嘴', hotels: 38 },
  { name: '深圳南山科技园', hotels: 32 },
];

const mockPrecheck = {
  total: 156,
  complete: 142,
  incomplete: 14,
  issues: [
    { type: 'contact', count: 8, label: '联系人缺失' },
    { type: 'entity', count: 4, label: '签署主体待确认' },
    { type: 'license', count: 2, label: '资质待更新' },
  ]
};

export function WizardStep3({ formData, updateFormData }: WizardStep3Props) {
  const [selectedPOIs] = useState(mockPOIs);

  // Calculate suggested deadlines (7 days for invite, 14 days for quote)
  const today = new Date();
  const suggestedInvite = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const suggestedQuote = new Date(today.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      {/* Context Banner */}
      <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="font-medium text-primary">下一步提交后，系统才会开始触达酒店</p>
          <p className="text-sm text-muted-foreground mt-1">
            当前仅确定酒店范围，不会发送任何邀约通知
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: Hotel Selection */}
        <div className="col-span-2 space-y-5">
          {/* Source Selection */}
          <div className="space-y-3">
            <Label className="text-base font-medium">酒店选择方式</Label>
            <div className="grid grid-cols-3 gap-3">
              {hotelSources.map(source => {
                const Icon = source.icon;
                return (
                  <div
                    key={source.id}
                    className={cn(
                      "p-4 border rounded-lg cursor-pointer transition-all text-center relative",
                      formData.hotelSource === source.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                        : "hover:border-muted-foreground/50"
                    )}
                    onClick={() => updateFormData('hotelSource', source.id)}
                  >
                    {source.recommended && (
                      <Badge className="absolute -top-2 -right-2 text-xs">推荐</Badge>
                    )}
                    <Icon className={cn(
                      "w-8 h-8 mx-auto mb-2",
                      formData.hotelSource === source.id ? "text-primary" : "text-muted-foreground"
                    )} />
                    <p className="font-medium text-sm">{source.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{source.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* POI Selection (when POI source selected) */}
          {formData.hotelSource === 'poi' && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">企业出行关键地点</span>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 text-xs">
                    + 添加 POI
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedPOIs.map(poi => (
                    <Badge key={poi.name} variant="secondary" className="py-1.5">
                      {poi.name}
                      <span className="ml-2 text-primary">{poi.hotels}家</span>
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <Label className="text-sm text-muted-foreground">搜索半径</Label>
                  <Select value={formData.radius} onValueChange={v => updateFormData('radius', v)}>
                    <SelectTrigger className="w-28 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 公里</SelectItem>
                      <SelectItem value="3">3 公里</SelectItem>
                      <SelectItem value="5">5 公里</SelectItem>
                      <SelectItem value="10">10 公里</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Hotel Preview */}
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-sm">推荐酒店预览</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{mockPrecheck.total} 家酒店</Badge>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      查看完整清单
                    </Button>
                  </div>
                </div>
                <div className="h-28 bg-gradient-to-br from-primary/5 to-primary/10 rounded flex items-center justify-center text-muted-foreground text-sm border border-dashed">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-2 text-primary/40" />
                    <span>热力地图 · POI周边酒店分布</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Upload Area (when upload source selected) */}
          {formData.hotelSource === 'upload' && (
            <div className="p-8 border-2 border-dashed rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer">
              <FileSpreadsheet className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium">拖拽或点击上传酒店名单</p>
              <p className="text-sm text-muted-foreground mt-1">支持 Excel、CSV 格式，最大 5MB</p>
              <Button variant="outline" className="mt-4">选择文件</Button>
            </div>
          )}

          {/* History Selection (when history source selected) */}
          {formData.hotelSource === 'history' && (
            <div className="space-y-3">
              <Label className="text-sm">选择历史项目</Label>
              <Select>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="选择要复用的项目" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025年度华东区酒店协议 (186家)</SelectItem>
                  <SelectItem value="2024">2024年度全国酒店协议 (312家)</SelectItem>
                  <SelectItem value="2024-north">2024年度华北区酒店协议 (98家)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Timeline Preview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <Label className="text-base font-medium">时间节点</Label>
              <Badge variant="outline" className="text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                系统建议
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">邀约截止日期</Label>
                <Input 
                  type="date" 
                  value={formData.inviteDeadline || suggestedInvite}
                  onChange={e => updateFormData('inviteDeadline', e.target.value)}
                  className="h-10"
                />
                <p className="text-xs text-muted-foreground">建议：立项后 7 天内</p>
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">报价截止日期</Label>
                <Input 
                  type="date"
                  value={formData.quoteDeadline || suggestedQuote}
                  onChange={e => updateFormData('quoteDeadline', e.target.value)}
                  className="h-10"
                />
                <p className="text-xs text-muted-foreground">建议：邀约后 14 天</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Precheck Status */}
        <div className="space-y-4">
          <div className="p-4 rounded-lg border bg-card sticky top-4">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <span className="font-medium">酒店预检状态</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">{mockPrecheck.complete}</div>
                <div className="text-xs text-green-700">资料完整</div>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-amber-600">{mockPrecheck.incomplete}</div>
                <div className="text-xs text-amber-700">待补齐</div>
              </div>
            </div>

            {/* Issues List */}
            {mockPrecheck.incomplete > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <AlertTriangle className="w-3 h-3" />
                  <span>发现以下问题（不阻止进入下一步）</span>
                </div>
                <div className="space-y-1.5">
                  {mockPrecheck.issues.map(issue => (
                    <div key={issue.type} className="flex items-center justify-between p-2 bg-amber-50/50 rounded text-sm">
                      <span className="text-amber-800">{issue.label}</span>
                      <Badge variant="outline" className="text-amber-600 border-amber-300">
                        {issue.count} 家
                      </Badge>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  系统将在项目启动后自动生成补齐任务
                </p>
              </div>
            )}

            {/* Dedup Result */}
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-600" />
                <span>已自动去重 & 集团归并</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 ml-6">
                合并 12 家集团酒店为 3 个集团账户
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
