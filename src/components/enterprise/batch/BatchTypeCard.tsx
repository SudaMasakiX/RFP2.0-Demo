import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Upload, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BatchType } from '@/types/batch';

interface BatchTypeCardProps {
  type: BatchType;
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

const typeConfig: Record<BatchType, {
  title: string;
  description: string;
  icon: typeof RefreshCw;
  features: string[];
  badge?: string;
}> = {
  new: {
    title: '新签批次',
    description: '邀请新酒店参与RFP竞标',
    icon: Upload,
    features: ['酒店准入判定', 'RFP报价收集', '评标与中标'],
  },
  renewal: {
    title: '续签批次',
    description: '到期协议酒店续约',
    icon: RefreshCw,
    features: ['继承上期协议', '变更审批', '快速续签通道'],
    badge: '支持快速通道',
  },
  managed: {
    title: '托管上架批次',
    description: '线下签约酒店系统上架',
    icon: Upload,
    features: ['数据导入清洗', '自动化映射', '快速上架通道'],
    badge: '支持快速通道',
  },
};

export function BatchTypeCard({ type, selected, onSelect, disabled }: BatchTypeCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        selected && 'ring-2 ring-primary border-primary',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      onClick={() => !disabled && onSelect()}
    >
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div className={cn(
            'w-12 h-12 rounded-lg flex items-center justify-center',
            type === 'renewal' ? 'bg-blue-100' : type === 'managed' ? 'bg-amber-100' : 'bg-emerald-100'
          )}>
            <Icon className={cn(
              'w-6 h-6',
              type === 'renewal' ? 'text-blue-600' : type === 'managed' ? 'text-amber-600' : 'text-emerald-600'
            )} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">{config.title}</h3>
              {config.badge && (
                <Badge variant="secondary" className="text-xs gap-1">
                  <Zap className="w-3 h-3" />
                  {config.badge}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{config.description}</p>
            <ul className="space-y-1">
              {config.features.map((feature, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
