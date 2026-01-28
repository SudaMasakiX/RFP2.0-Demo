import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Calendar, CheckCircle2 } from 'lucide-react';

interface ComparisonRowProps {
  label: string;
  oldValue: React.ReactNode;
  newValue: React.ReactNode;
  changeType?: 'none' | 'date-adjust' | 'price-increase' | 'price-decrease' | 'benefit-downgrade' | 'benefit-upgrade';
  changeLabel?: string;
  className?: string;
}

export function ComparisonRow({
  label,
  oldValue,
  newValue,
  changeType = 'none',
  changeLabel,
  className,
}: ComparisonRowProps) {
  const getChangeBadge = () => {
    if (changeType === 'none' || !changeLabel) return null;

    const badgeConfig = {
      'date-adjust': {
        variant: 'outline' as const,
        className: 'bg-success/10 text-success border-success/30',
        icon: <Calendar className="w-3 h-3 mr-1" />,
      },
      'price-increase': {
        variant: 'outline' as const,
        className: 'bg-destructive/10 text-destructive border-destructive/30',
        icon: <TrendingUp className="w-3 h-3 mr-1" />,
      },
      'price-decrease': {
        variant: 'outline' as const,
        className: 'bg-success/10 text-success border-success/30',
        icon: <TrendingDown className="w-3 h-3 mr-1" />,
      },
      'benefit-downgrade': {
        variant: 'outline' as const,
        className: 'bg-warning/10 text-warning border-warning/30',
        icon: <TrendingDown className="w-3 h-3 mr-1" />,
      },
      'benefit-upgrade': {
        variant: 'outline' as const,
        className: 'bg-success/10 text-success border-success/30',
        icon: <CheckCircle2 className="w-3 h-3 mr-1" />,
      },
    };

    const config = badgeConfig[changeType];

    return (
      <Badge variant={config.variant} className={cn('text-xs ml-2', config.className)}>
        {config.icon}
        {changeLabel}
      </Badge>
    );
  };

  return (
    <div className={cn('grid grid-cols-[180px_1fr_1fr] gap-4 py-3 border-b border-border/50 items-center', className)}>
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div className="text-sm text-muted-foreground bg-muted/30 rounded px-3 py-2">{oldValue}</div>
      <div className="flex items-center">
        <div
          className={cn(
            'text-sm rounded px-3 py-2 flex-1',
            changeType === 'none' && 'bg-muted/30',
            changeType === 'date-adjust' && 'bg-success/5 border border-success/20',
            changeType === 'price-increase' && 'bg-destructive/5 border border-destructive/20 text-destructive font-medium',
            changeType === 'price-decrease' && 'bg-success/5 border border-success/20 text-success font-medium',
            changeType === 'benefit-downgrade' && 'bg-warning/5 border border-warning/20 text-warning font-medium',
            changeType === 'benefit-upgrade' && 'bg-success/5 border border-success/20 text-success font-medium'
          )}
        >
          {newValue}
        </div>
        {getChangeBadge()}
      </div>
    </div>
  );
}
