import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Building2, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import type { RenewalTask } from '@/types/bidding';

interface RenewalCardProps {
  task: RenewalTask;
  onConfirmRenewal: () => void;
  onRequestPriceChange: () => void;
}

export function RenewalCard({ task, onConfirmRenewal, onRequestPriceChange }: RenewalCardProps) {
  const hasIncrease = task.priceChange > 0;
  const hasDecrease = task.priceChange < 0;

  return (
    <div className="section-card group hover:border-info/30 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-info/10 text-info border-info/20 font-medium">
            🔵 协议续约
          </Badge>
          {task.isNearby && (
            <Badge variant="outline" className="text-xs bg-muted text-muted-foreground">
              <MapPin className="w-3 h-3 mr-1" />
              {task.distance}
            </Badge>
          )}
        </div>
        {task.daysLeft <= 7 && (
          <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive border-destructive/20">
            <Clock className="w-3 h-3 mr-1" />
            {task.daysLeft}天后截止
          </Badge>
        )}
      </div>

      <div className="mb-3">
        <h3 className="font-semibold text-base">{task.projectName}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <Building2 className="w-3.5 h-3.5" />
          {task.enterpriseName}
        </div>
      </div>

      {/* Price Comparison */}
      <div className="bg-muted/30 rounded-lg p-3 mb-3 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">2025 协议价:</span>
          <span className="font-medium">¥{task.lastYearPrice}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">2026 建议续约价:</span>
          <div className="flex items-center gap-2">
            <span className="font-medium">¥{task.suggestedPrice}</span>
            {hasIncrease && (
              <span className="inline-flex items-center text-xs text-destructive">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +{task.priceChange}%
              </span>
            )}
            {hasDecrease && (
              <span className="inline-flex items-center text-xs text-success">
                <TrendingDown className="w-3 h-3 mr-0.5" />
                {task.priceChange}%
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between text-sm pt-2 border-t border-border/50">
          <span className="text-muted-foreground">去年产量:</span>
          <span className="font-medium">{task.lastYearNights} 间夜</span>
        </div>
      </div>

      {task.lastUpdate && (
        <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 mb-3">
          {task.lastUpdate}
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        <Button 
          size="sm" 
          className="flex-1 bg-info hover:bg-info/90 text-white"
          onClick={onConfirmRenewal}
        >
          <RefreshCw className="w-4 h-4 mr-1" />
          确认续约
        </Button>
        <Button 
          size="sm" 
          variant="outline"
          onClick={onRequestPriceChange}
        >
          申请调价
        </Button>
      </div>
    </div>
  );
}
