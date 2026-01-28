import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, AlertCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceScoreCardProps {
  score: number;
  maxScore?: number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
  riskCount?: number;
  className?: string;
  onViewDetails?: () => void;
}

export function ServiceScoreCard({
  score,
  maxScore = 100,
  trend = 'neutral',
  trendValue,
  riskCount,
  className,
  onViewDetails,
}: ServiceScoreCardProps) {
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getStrokeColor = () => {
    if (percentage >= 80) return 'stroke-success';
    if (percentage >= 60) return 'stroke-warning';
    return 'stroke-destructive';
  };

  return (
    <div className={cn('bg-card rounded-xl border border-border p-5', className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">综合服务分</h3>
          {trendValue && (
            <div className={cn(
              'flex items-center gap-1 mt-1 text-xs font-medium',
              trend === 'up' ? 'text-success' : trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
            )}>
              {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : trend === 'down' ? <TrendingDown className="w-3 h-3" /> : null}
              {trend === 'up' && '+'}{trendValue} 较上月
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={onViewDetails} className="text-xs">
          查看扣分明细
          <ChevronRight className="w-3 h-3 ml-1" />
        </Button>
      </div>

      <div className="flex items-center gap-6">
        {/* Circular progress */}
        <div className="relative w-28 h-28">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-muted/30"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              className={getStrokeColor()}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset,
                transition: 'stroke-dashoffset 0.5s ease-in-out',
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={cn('text-3xl font-bold', getScoreColor())}>{score}</span>
          </div>
        </div>

        {/* Risk indicator */}
        {riskCount !== undefined && riskCount > 0 && (
          <div className="flex-1">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <div>
                <div className="text-sm font-medium text-destructive">本周履约风险</div>
                <div className="text-lg font-bold text-destructive">{riskCount} 项</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
