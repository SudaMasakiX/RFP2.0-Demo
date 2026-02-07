import { AlertTriangle, MapPin, ArrowRight, TrendingDown, Building2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface CoverageGap {
  id: string;
  poiName: string;
  city: string;
  gapType: 'no-coverage' | 'low-compliance' | 'expiring';
  description: string;
  currentHotel?: string;
  currentScore?: number;
  suggestedCount: number;
}

interface CoverageGapPanelProps {
  gaps: CoverageGap[];
  onViewSuggestions?: (gap: CoverageGap) => void;
  className?: string;
}

const gapTypeConfig: Record<string, { label: string; color: string; icon: typeof AlertTriangle }> = {
  'no-coverage': { label: '无覆盖', color: 'bg-destructive/10 text-destructive border-destructive/20', icon: AlertTriangle },
  'low-compliance': { label: '低履约', color: 'bg-warning/10 text-warning border-warning/20', icon: TrendingDown },
  'expiring': { label: '即将到期', color: 'bg-info/10 text-info border-info/20', icon: AlertTriangle },
};

export function CoverageGapPanel({ gaps, onViewSuggestions, className }: CoverageGapPanelProps) {
  if (gaps.length === 0) {
    return (
      <div className={cn('p-6 text-center', className)}>
        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
          <MapPin className="w-6 h-6 text-success" />
        </div>
        <p className="text-sm font-medium">覆盖完整</p>
        <p className="text-xs text-muted-foreground mt-1">所有POI均有有效协议酒店覆盖</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {gaps.map((gap) => {
        const config = gapTypeConfig[gap.gapType];
        const Icon = config.icon;
        return (
          <div
            key={gap.id}
            className="p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className={cn('text-[10px] px-1.5', config.color)}>
                    <Icon className="w-3 h-3 mr-0.5" />
                    {config.label}
                  </Badge>
                  <span className="text-sm font-medium truncate">{gap.poiName}</span>
                  <span className="text-xs text-muted-foreground shrink-0">{gap.city}</span>
                </div>
                <p className="text-xs text-muted-foreground">{gap.description}</p>
                {gap.currentHotel && (
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                    <Building2 className="w-3 h-3 text-muted-foreground" />
                    <span className="text-muted-foreground">当前:</span>
                    <span>{gap.currentHotel}</span>
                    {gap.currentScore !== undefined && (
                      <span className={cn(
                        'font-medium',
                        gap.currentScore < 70 ? 'text-destructive' : 'text-warning'
                      )}>
                        {gap.currentScore}分
                      </span>
                    )}
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs shrink-0"
                onClick={() => onViewSuggestions?.(gap)}
              >
                {gap.suggestedCount} 个推荐
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
