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
        className: 'bg-success/10 text-success border-success/30',
        icon: <Calendar className="w-3 h-3" />,
      },
      'price-increase': {
        className: 'bg-destructive/10 text-destructive border-destructive/30',
        icon: <TrendingUp className="w-3 h-3" />,
      },
      'price-decrease': {
        className: 'bg-success/10 text-success border-success/30',
        icon: <TrendingDown className="w-3 h-3" />,
      },
      'benefit-downgrade': {
        className: 'bg-warning/10 text-warning border-warning/30',
        icon: <TrendingDown className="w-3 h-3" />,
      },
      'benefit-upgrade': {
        className: 'bg-success/10 text-success border-success/30',
        icon: <CheckCircle2 className="w-3 h-3" />,
      },
    };

    const config = badgeConfig[changeType];

    return (
      <Badge variant="outline" className={cn('text-xs gap-1 shrink-0', config.className)}>
        {config.icon}
        {changeLabel}
      </Badge>
    );
  };

  const getNewValueStyles = () => {
    switch (changeType) {
      case 'price-increase':
        return 'bg-destructive/5 border-2 border-destructive/30 ring-2 ring-destructive/10';
      case 'price-decrease':
        return 'bg-success/5 border-2 border-success/30 ring-2 ring-success/10';
      case 'benefit-downgrade':
        return 'bg-warning/5 border-2 border-warning/30 ring-2 ring-warning/10';
      case 'benefit-upgrade':
        return 'bg-success/5 border-2 border-success/30 ring-2 ring-success/10';
      case 'date-adjust':
        return 'bg-success/5 border border-success/20';
      default:
        return 'bg-muted/30 border border-transparent';
    }
  };

  const getTextStyles = () => {
    switch (changeType) {
      case 'price-increase':
        return 'text-destructive font-semibold';
      case 'price-decrease':
        return 'text-success font-semibold';
      case 'benefit-downgrade':
        return 'text-warning font-semibold';
      case 'benefit-upgrade':
        return 'text-success font-semibold';
      default:
        return '';
    }
  };

  return (
    <div className={cn('grid grid-cols-[160px_1fr_1fr_auto] gap-3 py-3 border-b border-border/50 items-center', className)}>
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div className="text-sm text-muted-foreground bg-muted/30 rounded-md px-3 py-2 border border-transparent">{oldValue}</div>
      <div
        className={cn(
          'text-sm rounded-md px-3 py-2 transition-all duration-200',
          getNewValueStyles(),
          getTextStyles()
        )}
      >
        {newValue}
      </div>
      <div className="w-28 flex justify-end">
        {getChangeBadge()}
      </div>
    </div>
  );
}
