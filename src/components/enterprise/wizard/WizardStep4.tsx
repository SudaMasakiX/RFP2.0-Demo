import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { 
  Upload, 
  Target, 
  Building2, 
  MapPin,
  AlertTriangle,
  Check,
  FileSpreadsheet,
  Sparkles,
  Info,
  CheckCircle2,
  XCircle
} from 'lucide-react';

interface WizardStep4Props {
  formData: {
    projectName: string;
    year: string;
    projectType: string;
    template: string;
    hotelSources: string[];
  };
  updateFormData: (field: string, value: any) => void;
}

const hotelSources = [
  { 
    id: 'upload', 
    label: '上传酒店清单', 
    icon: Upload, 
    desc: '导入Excel/CSV酒店名单'
  },
  { 
    id: 'history', 
    label: '从历史项目复用', 
    icon: Building2, 
    desc: '沿用往期签约酒店'
  },
  { 
    id: 'poi', 
    label: '基于 POI 推荐', 
    icon: Target, 
    desc: '根据出行热点智能推荐',
    recommended: true
  },
];

// Mock diagnostic data
const mockDiagnostics = {
  passed: [
    { label: '报价模板已配置', status: 'pass' },
    { label: '红线规则已设置', status: 'pass' },
    { label: '评标权重已确认', status: 'pass' },
  ],
  warnings: [
    { label: '部分酒店联系人待补齐', count: 8, status: 'warning' },
    { label: '2家酒店签署主体待确认', count: 2, status: 'warning' },
  ]
};

const templateLabels: Record<string, string> = {
  quick: '快速版模板',
  professional: '专业版模板',
  custom: '自定义模板'
};

const projectTypeLabels: Record<string, string> = {
  new: '新签项目',
  renewal: '续签项目',
  managed: '托管上架'
};

export function WizardStep4({ formData, updateFormData }: WizardStep4Props) {
  const [selectedHistory, setSelectedHistory] = useState('');
  
  const toggleSource = (id: string) => {
    const current = formData.hotelSources || [];
    const updated = current.includes(id) 
      ? current.filter(s => s !== id) 
      : [...current, id];
    updateFormData('hotelSources', updated);
  };

  const hasSelectedSources = (formData.hotelSources || []).length > 0;

  // Mock hotel count based on selected sources
  const estimatedHotels = (formData.hotelSources || []).reduce((acc, source) => {
    if (source === 'poi') return acc + 156;
    if (source === 'history') return acc + 98;
    if (source === 'upload') return acc + 45;
    return acc;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Hotel Selection */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          <Label className="text-base font-semibold">酒店选择方式</Label>
          <Badge variant="outline" className="text-xs">可多选</Badge>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {hotelSources.map(source => {
            const Icon = source.icon;
            const isSelected = (formData.hotelSources || []).includes(source.id);
            
            return (
              <div
                key={source.id}
                className={cn(
                  "relative p-4 border rounded-lg cursor-pointer transition-all",
                  isSelected
                    ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                    : "border-muted hover:border-muted-foreground/50"
                )}
                onClick={() => toggleSource(source.id)}
              >
                {source.recommended && (
                  <Badge className="absolute -top-2 -right-2 text-xs gap-1">
                    <Sparkles className="w-3 h-3" />
                    推荐
                  </Badge>
                )}
                <div className="flex items-start gap-3">
                  <Checkbox checked={isSelected} className="mt-1" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={cn(
                        "w-4 h-4",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className="font-medium text-sm">{source.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{source.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* History Project Selector */}
        {(formData.hotelSources || []).includes('history') && (
          <div className="p-4 border rounded-lg bg-muted/30">
            <Label className="text-sm mb-2 block">选择历史项目</Label>
            <Select value={selectedHistory} onValueChange={setSelectedHistory}>
              <SelectTrigger>
                <SelectValue placeholder="选择要复用的项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025-east">2025年度华东区酒店协议 (186家)</SelectItem>
                <SelectItem value="2024-all">2024年度全国酒店协议 (312家)</SelectItem>
                <SelectItem value="2024-north">2024年度华北区酒店协议 (98家)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Upload Area */}
        {(formData.hotelSources || []).includes('upload') && (
          <div className="p-6 border-2 border-dashed rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20">
            <FileSpreadsheet className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
            <p className="font-medium text-sm">拖拽或点击上传酒店名单</p>
            <p className="text-xs text-muted-foreground mt-1">支持 Excel、CSV 格式</p>
            <Button variant="outline" size="sm" className="mt-3">选择文件</Button>
          </div>
        )}

        {/* Hotel Stats */}
        {hasSelectedSources && (
          <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm">预计酒店数量：</span>
              <Badge variant="secondary" className="font-semibold">{estimatedHotels} 家</Badge>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="w-4 h-4" />
              <span>集团: 23</span>
              <span>单体: {estimatedHotels - 23}</span>
            </div>
          </div>
        )}
      </div>

      {/* System Diagnostics */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-muted-foreground" />
          <Label className="text-base font-semibold">系统诊断</Label>
        </div>

        <div className="p-4 border rounded-lg bg-card space-y-3">
          {/* Passed Items */}
          {mockDiagnostics.passed.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>{item.label}</span>
            </div>
          ))}
          
          {/* Warnings */}
          {mockDiagnostics.warnings.length > 0 && (
            <div className="pt-3 border-t space-y-2">
              <div className="flex items-center gap-1 text-xs text-amber-700">
                <AlertTriangle className="w-3 h-3" />
                <span>以下问题不阻止创建，可后续处理</span>
              </div>
              {mockDiagnostics.warnings.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-amber-700">
                  <XCircle className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Summary */}
      <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-5 h-5 text-primary" />
          <span className="font-semibold text-primary">项目摘要</span>
        </div>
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
            <span className="text-muted-foreground">项目类型</span>
            <span>{projectTypeLabels[formData.projectType] || '新签项目'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">报价模板</span>
            <span>{templateLabels[formData.template] || '-'}</span>
          </div>
        </div>
      </div>

      {/* Final Prompt */}
      <div className="text-center p-4 bg-muted/50 rounded-lg space-y-2">
        <p className="text-sm font-medium">
          🚀 创建后，项目将进入「准备邀约」状态
        </p>
        <p className="text-xs text-muted-foreground">
          下一步将进行酒店准入校验与邀约发送
        </p>
      </div>
    </div>
  );
}
