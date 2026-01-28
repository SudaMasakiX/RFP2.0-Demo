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
        className: 'bg-success/10 text-success border-success/20 text-[10px] px-1.5 py-0.5',
        icon: <Calendar className="w-2.5 h-2.5" />,
      },
      'price-increase': {
        className: 'bg-destructive/10 text-destructive border-destructive/20 text-[10px] px-1.5 py-0.5',
        icon: <TrendingUp className="w-2.5 h-2.5" />,
      },
      'price-decrease': {
        className: 'bg-success/10 text-success border-success/20 text-[10px] px-1.5 py-0.5',
        icon: <TrendingDown className="w-2.5 h-2.5" />,
      },
      'benefit-downgrade': {
        className: 'bg-warning/10 text-warning border-warning/20 text-[10px] px-1.5 py-0.5',
        icon: <TrendingDown className="w-2.5 h-2.5" />,
      },
      'benefit-upgrade': {
        className: 'bg-success/10 text-success border-success/20 text-[10px] px-1.5 py-0.5',
        icon: <CheckCircle2 className="w-2.5 h-2.5" />,
      },
    };

    const config = badgeConfig[changeType];

    return (
      <Badge variant="outline" className={cn('gap-0.5 shrink-0 font-normal', config.className)}>
        {config.icon}
        {changeLabel}
      </Badge>
    );
  };

  // 只在价格/权益变化时使用细微的左侧指示条
  const getIndicatorColor = () => {
    switch (changeType) {
      case 'price-increase':
        return 'border-l-2 border-l-destructive';
      case 'price-decrease':
        return 'border-l-2 border-l-success';
      case 'benefit-downgrade':
        return 'border-l-2 border-l-warning';
      case 'benefit-upgrade':
        return 'border-l-2 border-l-success';
      case 'date-adjust':
        return 'border-l-2 border-l-success/50';
      default:
        return 'border-l-2 border-l-transparent';
    }
  };

  const getTextStyles = () => {
    switch (changeType) {
      case 'price-increase':
        return 'text-destructive font-medium';
      case 'price-decrease':
        return 'text-success font-medium';
      case 'benefit-downgrade':
        return 'text-warning font-medium';
      case 'benefit-upgrade':
        return 'text-success font-medium';
      default:
        return '';
    }
  };

  return (
    <div className={cn('grid grid-cols-[140px_1fr_1fr_auto] gap-2 py-2.5 border-b border-border/40 items-center', className)}>
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className="text-xs text-muted-foreground bg-muted/20 rounded px-2.5 py-1.5">{oldValue}</div>
      <div
        className={cn(
          'text-xs rounded px-2.5 py-1.5 bg-muted/20',
          getIndicatorColor(),
          getTextStyles()
        )}
      >
        {newValue}
      </div>
      <div className="w-24 flex justify-end">
        {getChangeBadge()}
      </div>
    </div>
  );
}
