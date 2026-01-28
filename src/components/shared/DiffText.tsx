import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface DiffTextProps {
  value: string | number;
  diff?: number;
  diffLabel?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function DiffText({ 
  value, 
  diff, 
  diffLabel, 
  showIcon = true, 
  size = 'md',
  className 
}: DiffTextProps) {
  const isPositive = diff && diff > 0;
  const isNegative = diff && diff < 0;
  const isNeutral = !diff || diff === 0;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const iconSize = size === 'lg' ? 16 : size === 'md' ? 14 : 12;

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className={cn('font-semibold', sizeClasses[size])}>{value}</span>
      {diff !== undefined && (
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-xs font-medium',
            isPositive && 'text-success',
            isNegative && 'text-destructive',
            isNeutral && 'text-muted-foreground'
          )}
        >
          {showIcon && (
            <>
              {isPositive && <TrendingUp size={iconSize} />}
              {isNegative && <TrendingDown size={iconSize} />}
              {isNeutral && <Minus size={iconSize} />}
            </>
          )}
          <span>
            {isPositive && '+'}
            {diff}%
            {diffLabel && ` ${diffLabel}`}
          </span>
        </span>
      )}
    </span>
  );
}
