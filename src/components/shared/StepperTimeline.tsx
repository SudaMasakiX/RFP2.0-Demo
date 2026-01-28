import { cn } from '@/lib/utils';
import { Check, AlertCircle, Clock } from 'lucide-react';

interface Step {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'upcoming' | 'blocked';
  blockedReason?: string;
}

interface StepperTimelineProps {
  steps: Step[];
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md';
  className?: string;
}

export function StepperTimeline({ 
  steps, 
  orientation = 'horizontal',
  size = 'md',
  className 
}: StepperTimelineProps) {
  const isHorizontal = orientation === 'horizontal';
  const iconSize = size === 'sm' ? 14 : 16;

  return (
    <div 
      className={cn(
        'flex',
        isHorizontal ? 'flex-row items-center gap-2' : 'flex-col gap-3',
        className
      )}
    >
      {steps.map((step, index) => (
        <div
          key={step.id}
          className={cn(
            'flex items-center',
            isHorizontal ? 'flex-1' : 'gap-3'
          )}
        >
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'flex items-center justify-center rounded-full border-2 transition-all',
                size === 'sm' ? 'w-6 h-6' : 'w-8 h-8',
                step.status === 'completed' && 'bg-success border-success text-success-foreground',
                step.status === 'current' && 'bg-primary border-primary text-primary-foreground',
                step.status === 'upcoming' && 'bg-muted border-border text-muted-foreground',
                step.status === 'blocked' && 'bg-destructive/10 border-destructive text-destructive'
              )}
            >
              {step.status === 'completed' && <Check size={iconSize} />}
              {step.status === 'current' && <Clock size={iconSize} />}
              {step.status === 'blocked' && <AlertCircle size={iconSize} />}
              {step.status === 'upcoming' && (
                <span className="text-xs font-medium">{index + 1}</span>
              )}
            </div>
            <div className={cn(!isHorizontal && 'flex-1')}>
              <span 
                className={cn(
                  'text-xs font-medium whitespace-nowrap',
                  step.status === 'completed' && 'text-success',
                  step.status === 'current' && 'text-primary',
                  step.status === 'upcoming' && 'text-muted-foreground',
                  step.status === 'blocked' && 'text-destructive'
                )}
              >
                {step.label}
              </span>
              {step.blockedReason && (
                <p className="text-xs text-destructive/80 mt-0.5 truncate max-w-[120px]">
                  {step.blockedReason}
                </p>
              )}
            </div>
          </div>

          {/* Connector line */}
          {index < steps.length - 1 && isHorizontal && (
            <div 
              className={cn(
                'flex-1 h-0.5 mx-2',
                step.status === 'completed' ? 'bg-success' : 'bg-border'
              )} 
            />
          )}
        </div>
      ))}
    </div>
  );
}
