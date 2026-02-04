import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Info, Sparkles } from 'lucide-react';

interface WizardStep1Props {
  formData: {
    projectName: string;
    year: string;
    projectType: string;
    description: string;
  };
  updateFormData: (field: string, value: any) => void;
}

export function WizardStep1({ formData, updateFormData }: WizardStep1Props) {
  // Auto-generated values
  const projectCode = `PRJ-${formData.year}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
  const currentUser = '张三（当前用户）';

  return (
    <div className="space-y-6">
      {/* Step Context Banner */}
      <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="font-medium text-primary">这一步只是在创建项目，不会触达酒店</p>
          <p className="text-sm text-muted-foreground mt-1">
            完成基础信息后，您可以继续配置规则和酒店范围
          </p>
        </div>
      </div>

      {/* Main Form */}
      <div className="space-y-5">
        {/* Project Name - Required */}
        <div className="space-y-2">
          <Label className="text-base">
            项目名称 <span className="text-destructive">*</span>
          </Label>
          <Input 
            placeholder="如：2026年度华东区酒店协议新签项目"
            value={formData.projectName}
            onChange={e => updateFormData('projectName', e.target.value)}
            className="h-11"
          />
          <p className="text-xs text-muted-foreground">
            建议包含年度、区域、项目类型等关键信息，便于后续识别
          </p>
        </div>

        {/* Year & Type Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-base">
              项目年度 <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.year} onValueChange={v => updateFormData('year', v)}>
              <SelectTrigger className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025年</SelectItem>
                <SelectItem value="2026">2026年</SelectItem>
                <SelectItem value="2027">2027年</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-base">
              项目类型 <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.projectType} onValueChange={v => updateFormData('projectType', v)}>
              <SelectTrigger className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">
                  <div className="flex items-center gap-2">
                    <span>新签项目</span>
                    <Badge variant="secondary" className="text-xs">推荐</Badge>
                  </div>
                </SelectItem>
                <SelectItem value="renewal">续签项目</SelectItem>
                <SelectItem value="managed">托管上架</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Description - Optional */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-base">项目简介</Label>
            <span className="text-xs text-muted-foreground">选填</span>
          </div>
          <Textarea 
            placeholder="描述项目背景、目标、预算等信息，帮助协作成员快速理解..."
            className="min-h-[80px] resize-none"
            value={formData.description}
            onChange={e => updateFormData('description', e.target.value)}
          />
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            可在项目创建后随时补充
          </p>
        </div>
      </div>

      {/* Auto-generated Info */}
      <div className="p-4 bg-muted/50 rounded-lg space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Sparkles className="w-4 h-4 text-primary" />
          系统自动生成
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">项目编号</span>
            <span className="font-mono">{projectCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">项目负责人</span>
            <span>{currentUser}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
