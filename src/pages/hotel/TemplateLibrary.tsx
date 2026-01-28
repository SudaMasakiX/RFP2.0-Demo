import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Plus,
  MoreHorizontal,
  Copy,
  Pencil,
  Trash2,
  Coffee,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Template {
  id: string;
  name: string;
  basePrice: number;
  breakfastCount: number;
  lraEnabled: boolean;
  pmsRateCode: string;
  usageCount: number;
  lastUsed: string;
  isDefault: boolean;
}

const templates: Template[] = [
  {
    id: '1',
    name: '标准协议价模版',
    basePrice: 580,
    breakfastCount: 2,
    lraEnabled: true,
    pmsRateCode: 'CORP_STD',
    usageCount: 45,
    lastUsed: '2026-01-25',
    isDefault: true,
  },
  {
    id: '2',
    name: '高端客户专属模版',
    basePrice: 880,
    breakfastCount: 2,
    lraEnabled: true,
    pmsRateCode: 'CORP_VIP',
    usageCount: 12,
    lastUsed: '2026-01-20',
    isDefault: false,
  },
  {
    id: '3',
    name: '经济型报价模版',
    basePrice: 380,
    breakfastCount: 1,
    lraEnabled: false,
    pmsRateCode: 'CORP_ECO',
    usageCount: 28,
    lastUsed: '2026-01-22',
    isDefault: false,
  },
  {
    id: '4',
    name: '长住优惠模版',
    basePrice: 450,
    breakfastCount: 1,
    lraEnabled: true,
    pmsRateCode: 'CORP_LTS',
    usageCount: 8,
    lastUsed: '2026-01-18',
    isDefault: false,
  },
];

function TemplateCard({ template }: { template: Template }) {
  return (
    <div className="section-card group hover:border-primary/30 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">{template.name}</h3>
          {template.isDefault && (
            <Badge variant="secondary" className="text-xs">默认</Badge>
          )}
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">基础价格</span>
          <span className="font-medium">¥{template.basePrice}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">早餐份数</span>
          <div className="flex items-center gap-1">
            <Coffee className="w-3.5 h-3.5 text-muted-foreground" />
            <span>{template.breakfastCount}份</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">LRA保证</span>
          <Badge variant={template.lraEnabled ? 'default' : 'secondary'} className="text-xs">
            {template.lraEnabled ? '启用' : '禁用'}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">PMS Rate Code</span>
          <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{template.pmsRateCode}</code>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50 text-xs text-muted-foreground">
        <span>已使用 {template.usageCount} 次</span>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {template.lastUsed}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="outline" size="sm" className="flex-1 gap-1">
          <Copy className="w-3.5 h-3.5" />
          复制
        </Button>
        <Button variant="outline" size="sm" className="flex-1 gap-1">
          <Pencil className="w-3.5 h-3.5" />
          编辑
        </Button>
        <Button variant="ghost" size="sm" className="text-destructive">
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

export default function TemplateLibrary() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">模版库</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理报价模版，快速生成标准化报价
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              新建模版
            </Button>
          </div>

          {/* Search */}
          <div className="section-card">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索模版名称..."
                className="pl-9"
              />
            </div>
          </div>

          {/* Template Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {templates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
