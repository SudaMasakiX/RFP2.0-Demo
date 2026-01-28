import { cn } from '@/lib/utils';

type StatusType = 
  | 'active' 
  | 'negotiating' 
  | 'rejected' 
  | 'pending-sign' 
  | 'pending-launch' 
  | 'overdue'
  | 'expiring'
  | 'completed'
  | 'at-risk'
  | 'on-track'
  | 'delayed';

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  'active': { label: '生效中', className: 'bg-success/10 text-success border-success/20' },
  'negotiating': { label: '议价中', className: 'bg-warning/10 text-warning border-warning/20' },
  'rejected': { label: '已驳回', className: 'bg-destructive/10 text-destructive border-destructive/20' },
  'pending-sign': { label: '待签署', className: 'bg-info/10 text-info border-info/20' },
  'pending-launch': { label: '待上线', className: 'bg-portal-accent/10 text-portal-accent border-portal-accent/20' },
  'overdue': { label: '超期', className: 'bg-destructive/10 text-destructive border-destructive/20' },
  'expiring': { label: '即将到期', className: 'bg-warning/10 text-warning border-warning/20' },
  'completed': { label: '已完成', className: 'bg-success/10 text-success border-success/20' },
  'at-risk': { label: '有风险', className: 'bg-warning/10 text-warning border-warning/20' },
  'on-track': { label: '正常', className: 'bg-success/10 text-success border-success/20' },
  'delayed': { label: '延期', className: 'bg-destructive/10 text-destructive border-destructive/20' },
};

interface StatusBadgeProps {
  status: StatusType;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusBadge({ status, size = 'md', className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
