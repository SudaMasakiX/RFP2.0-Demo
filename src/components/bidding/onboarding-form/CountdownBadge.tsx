import { useCountdown } from './useCountdown';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CountdownBadgeProps {
  hours: number;
  className?: string;
}

export function CountdownBadge({ hours, className }: CountdownBadgeProps) {
  const { formatted, seconds } = useCountdown(hours);

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background/80 border border-warning/30',
        className
      )}
    >
      <Clock className="w-3.5 h-3.5 text-warning" />
      <span className="text-xs text-muted-foreground">剩余</span>
      <span className="font-mono text-sm font-semibold text-warning tabular-nums">
        {formatted.split(':').map((part, idx) => (
          <span key={idx}>
            <span className={cn(idx === 2 && 'animate-pulse')}>{part}</span>
            {idx < 2 && <span className="text-muted-foreground">:</span>}
          </span>
        ))}
      </span>
      <span className="text-xs text-muted-foreground">自动生效</span>
    </div>
  );
}
