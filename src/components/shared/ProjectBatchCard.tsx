import { cn } from '@/lib/utils';
import { StatusBadge } from './StatusBadge';
import { StepperTimeline } from './StepperTimeline';
import { Button } from '@/components/ui/button';
import { ChevronRight, User, Calendar, AlertCircle } from 'lucide-react';

interface ProjectBatchCardProps {
  name: string;
  type: 'new' | 'renewal' | 'managed';
  currentStep: number;
  totalSteps: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  blockedReason?: string;
  owner: string;
  dueDate: string;
  onAction?: () => void;
  actionLabel?: string;
  className?: string;
}

const typeLabels: Record<string, string> = {
  new: '新签',
  renewal: '续签',
  managed: '托管',
};

const typeColors: Record<string, string> = {
  new: 'bg-info/10 text-info',
  renewal: 'bg-success/10 text-success',
  managed: 'bg-portal-accent/10 text-portal-accent',
};

export function ProjectBatchCard({
  name,
  type,
  currentStep,
  totalSteps,
  status,
  blockedReason,
  owner,
  dueDate,
  onAction,
  actionLabel = '进入推进',
  className,
}: ProjectBatchCardProps) {
  const steps = [
    { id: '1', label: '立项', status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'current' : 'upcoming' },
    { id: '2', label: '报价', status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'current' : 'upcoming' },
    { id: '3', label: '议价', status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'current' : 'upcoming' },
    { id: '4', label: '签约', status: currentStep > 4 ? 'completed' : currentStep === 4 ? 'current' : 'upcoming' },
    { id: '5', label: '上线', status: currentStep > 5 ? 'completed' : currentStep === 5 ? 'current' : 'upcoming' },
  ].map((step, index) => ({
    ...step,
    status: status === 'delayed' && index === currentStep - 1 ? 'blocked' : step.status,
    blockedReason: status === 'delayed' && index === currentStep - 1 ? blockedReason : undefined,
  })) as { id: string; label: string; status: 'completed' | 'current' | 'upcoming' | 'blocked'; blockedReason?: string }[];

  return (
    <div className={cn(
      'bg-card rounded-xl border border-border p-4 hover:shadow-card-hover transition-all',
      status === 'delayed' && 'border-destructive/30',
      status === 'at-risk' && 'border-warning/30',
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={cn('px-2 py-0.5 rounded text-xs font-medium', typeColors[type])}>
            {typeLabels[type]}
          </span>
          <h4 className="font-semibold">{name}</h4>
        </div>
        <StatusBadge status={status} size="sm" />
      </div>

      {/* Progress */}
      <div className="mb-4">
        <StepperTimeline steps={steps} size="sm" />
      </div>

      {/* Blocked reason */}
      {blockedReason && (
        <div className="flex items-center gap-2 p-2 mb-3 rounded-lg bg-destructive/5 text-destructive text-xs">
          <AlertCircle className="w-3 h-3" />
          卡点：{blockedReason}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {owner}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {dueDate}
          </span>
        </div>
        <Button size="sm" variant="ghost" onClick={onAction} className="text-xs">
          {actionLabel}
          <ChevronRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  );
}
