import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Building2, TrendingUp, TrendingDown, RefreshCw, Calendar, BarChart3 } from 'lucide-react';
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
    <div className="section-card group hover:border-info/30 transition-all flex flex-col h-full">
      {/* Header Tags */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-info/10 text-info border-info/20 font-medium">
            🔵 协议续约
          </Badge>
          {task.isHighValue && (
            <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20">
              优质客户
            </Badge>
          )}
        </div>
        {task.daysLeft <= 7 && (
          <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive border-destructive/20 shrink-0">
            <Clock className="w-3 h-3 mr-1" />
            {task.daysLeft}天后截止
          </Badge>
        )}
      </div>

      {/* Main Content - Flex Grow */}
      <div className="flex-1 space-y-3">
        {/* Project & Enterprise */}
        <div>
          <h3 className="font-semibold text-base line-clamp-1">{task.projectName}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="line-clamp-1">{task.enterpriseName}</span>
          </div>
        </div>

        {/* Price Comparison */}
        <div className="bg-muted/30 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">2025 协议价:</span>
            <span className="font-medium">¥{task.lastYearPrice}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">2026 建议价:</span>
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
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BarChart3 className="w-3.5 h-3.5 shrink-0" />
            <span>去年 <span className="font-medium text-foreground">{task.lastYearNights}</span> 间夜</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium text-foreground">{task.distance}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>续约期 <span className="font-medium text-foreground">1年</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            <span>合作 <span className="font-medium text-foreground">3</span> 年</span>
          </div>
        </div>

        {/* Last Update */}
        {task.lastUpdate && (
          <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 line-clamp-1">
            {task.lastUpdate}
          </div>
        )}
      </div>

      {/* Fixed Action Footer */}
      <div className="flex items-center gap-2 pt-3 mt-3 border-t border-border/50">
        <Button 
          size="sm" 
          className="flex-1 h-9 bg-info hover:bg-info/90 text-white"
          onClick={onConfirmRenewal}
        >
          <RefreshCw className="w-4 h-4 mr-1" />
          确认续约
        </Button>
        <Button 
          size="sm" 
          variant="outline"
          className="h-9 px-3"
          onClick={onRequestPriceChange}
        >
          申请调价
        </Button>
      </div>
    </div>
  );
}
