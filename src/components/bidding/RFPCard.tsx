import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Star, TrendingUp, Building2, FileText, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RFPTask } from '@/types/bidding';

const quoteStatusConfig = {
  pending: { label: '待报价', className: 'bg-warning/10 text-warning border-warning/20' },
  quoting: { label: '报价中', className: 'bg-info/10 text-info border-info/20' },
  quoted: { label: '已报价', className: 'bg-success/10 text-success border-success/20' },
  negotiating: { label: '议价中', className: 'bg-primary/10 text-primary border-primary/20' },
};

interface RFPCardProps {
  task: RFPTask;
  onQuote: () => void;
  onViewDetails: () => void;
}

export function RFPCard({ task, onQuote, onViewDetails }: RFPCardProps) {
  const status = quoteStatusConfig[task.quoteStatus];

  return (
    <div className="section-card group hover:border-primary/30 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20 font-medium">
            🟢 新签招标
          </Badge>
          {task.isNearby && (
            <Badge variant="outline" className="text-xs bg-muted text-muted-foreground">
              <MapPin className="w-3 h-3 mr-1" />
              {task.distance}
            </Badge>
          )}
          {task.isHighValue && (
            <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20">
              <Star className="w-3 h-3 mr-1" />
              高价值
            </Badge>
          )}
        </div>
        <span className={cn(
          'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
          status.className
        )}>
          {status.label}
        </span>
      </div>

      <div className="mb-3">
        <h3 className="font-semibold text-base">{task.projectName}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <Building2 className="w-3.5 h-3.5" />
          {task.enterpriseName}
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>预估 <span className="font-medium text-foreground">{task.potentialNights}</span> 间夜/年</span>
        </div>
      </div>

      {task.daysLeft <= 7 && (
        <div className="flex items-center gap-2 text-xs text-destructive bg-destructive/10 rounded px-2 py-1.5 mb-3">
          <Clock className="w-3.5 h-3.5" />
          <span className="font-medium">竞标截止倒计时：{task.daysLeft} 天</span>
        </div>
      )}

      {task.lastUpdate && (
        <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 mb-3">
          {task.lastUpdate}
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        {task.quoteStatus === 'pending' && (
          <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" onClick={onQuote}>
            <FileText className="w-4 h-4 mr-1" />
            立即报价
          </Button>
        )}
        {task.quoteStatus === 'quoting' && (
          <Button size="sm" className="flex-1" onClick={onQuote}>
            继续填写
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        {task.quoteStatus === 'quoted' && (
          <Button size="sm" variant="outline" className="flex-1" onClick={onViewDetails}>
            查看报价
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        {task.quoteStatus === 'negotiating' && (
          <Button size="sm" className="flex-1" onClick={onQuote}>
            进入议价
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={onViewDetails}>
          详情
        </Button>
      </div>
    </div>
  );
}
