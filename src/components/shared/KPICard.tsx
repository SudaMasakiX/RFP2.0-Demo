import { cn } from '@/lib/utils';
import { DiffText } from './DiffText';
import { 
  TrendingUp, 
  TrendingDown,
  Building2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MapPin,
  FileCheck
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'projects': <FileCheck className="w-5 h-5" />,
  'overdue': <AlertTriangle className="w-5 h-5" />,
  'errors': <XCircle className="w-5 h-5" />,
  'coverage': <MapPin className="w-5 h-5" />,
  'agreements': <Building2 className="w-5 h-5" />,
  'success': <CheckCircle2 className="w-5 h-5" />,
};

interface KPICardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: string;
  variant?: 'default' | 'warning' | 'success' | 'danger';
  className?: string;
}

export function KPICard({
  label,
  value,
  change,
  changeLabel,
  icon,
  variant = 'default',
  className,
}: KPICardProps) {
  const variantClasses = {
    default: 'border-border/50',
    warning: 'border-warning/30 bg-warning/5',
    success: 'border-success/30 bg-success/5',
    danger: 'border-destructive/30 bg-destructive/5',
  };

  const iconColorClasses = {
    default: 'text-muted-foreground bg-muted',
    warning: 'text-warning bg-warning/10',
    success: 'text-success bg-success/10',
    danger: 'text-destructive bg-destructive/10',
  };

  return (
    <div className={cn(
      'stat-card flex flex-col h-full min-h-[120px]',
      variantClasses[variant],
      className
    )}>
      <div className="flex items-center justify-between mb-auto">
        {icon && iconMap[icon] && (
          <div className={cn('p-2 rounded-lg', iconColorClasses[variant])}>
            {iconMap[icon]}
          </div>
        )}
        {change !== undefined && (
          <div className={cn(
            'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full',
            change > 0 ? 'text-success bg-success/10' : change < 0 ? 'text-destructive bg-destructive/10' : 'text-muted-foreground bg-muted'
          )}>
            {change > 0 ? <TrendingUp className="w-3 h-3" /> : change < 0 ? <TrendingDown className="w-3 h-3" /> : null}
            {change > 0 && '+'}{change}%
          </div>
        )}
      </div>
      <div className="mt-3">
        <div className="kpi-value">{value}</div>
        <div className="kpi-label mt-1">{label}</div>
      </div>
      {changeLabel && (
        <div className="text-xs text-muted-foreground mt-2">{changeLabel}</div>
      )}
    </div>
  );
}
