import { cn } from '@/lib/utils';
import { AdmissionStatus, CompletionStatus } from '@/types/admission';
import { CheckCircle2, AlertTriangle, XCircle, Clock, Ban } from 'lucide-react';

const admissionConfig: Record<AdmissionStatus, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  passed: { 
    label: '通过', 
    className: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    icon: CheckCircle2
  },
  risk: { 
    label: '风险', 
    className: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: AlertTriangle
  },
  blocked: { 
    label: '拦截', 
    className: 'bg-red-100 text-red-700 border-red-200',
    icon: XCircle
  },
  pending: { 
    label: '待补齐', 
    className: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: Clock
  },
  rejected: { 
    label: '已拒绝', 
    className: 'bg-gray-100 text-gray-600 border-gray-200',
    icon: Ban
  },
};

const completionConfig: Record<CompletionStatus, { label: string; className: string }> = {
  waiting: { label: '等待处理', className: 'bg-gray-100 text-gray-600' },
  'in-progress': { label: '处理中', className: 'bg-blue-100 text-blue-700' },
  submitted: { label: '已提交', className: 'bg-purple-100 text-purple-700' },
  approved: { label: '已通过', className: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: '已退回', className: 'bg-red-100 text-red-700' },
  timeout: { label: '已超时', className: 'bg-orange-100 text-orange-700' },
};

interface AdmissionStatusBadgeProps {
  status: AdmissionStatus;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

export function AdmissionStatusBadge({ status, size = 'md', showIcon = true, className }: AdmissionStatusBadgeProps) {
  const config = admissionConfig[status];
  const Icon = config.icon;
  
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full border',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        config.className,
        className
      )}
    >
      {showIcon && <Icon className="w-3 h-3" />}
      {config.label}
    </span>
  );
}

interface CompletionStatusBadgeProps {
  status: CompletionStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export function CompletionStatusBadge({ status, size = 'md', className }: CompletionStatusBadgeProps) {
  const config = completionConfig[status];
  
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
