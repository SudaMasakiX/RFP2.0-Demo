import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Star, TrendingUp, Building2, FileText, Users, Calendar } from 'lucide-react';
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
    <div className="section-card group hover:border-primary/20 transition-all flex flex-col h-full">
      {/* Header Tags */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-muted/60 text-foreground border-border font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
            新签招标
          </Badge>
          {task.isHighValue && (
            <Badge variant="outline" className="text-xs bg-muted/60 text-muted-foreground border-border">
              <Star className="w-3 h-3 mr-1 text-amber-500" />
              高价值
            </Badge>
          )}
        </div>
        <span className={cn(
          'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border shrink-0',
          status.className
        )}>
          {status.label}
        </span>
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

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span>预估 <span className="font-medium text-foreground">{task.potentialNights}</span> 间夜</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium text-foreground">{task.distance}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>参与酒店 <span className="font-medium text-foreground">12</span> 家</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>协议期 <span className="font-medium text-foreground">1年</span></span>
          </div>
        </div>

        {/* Deadline Warning */}
        {task.daysLeft <= 7 && (
          <div className="flex items-center gap-2 text-xs text-destructive bg-destructive/10 rounded px-2 py-1.5">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium">竞标截止倒计时：{task.daysLeft} 天</span>
          </div>
        )}

        {/* Last Update */}
        {task.lastUpdate && (
          <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 line-clamp-1">
            {task.lastUpdate}
          </div>
        )}
      </div>

      {/* Fixed Action Footer */}
      <div className="flex items-center gap-2 pt-3 mt-3 border-t border-border/50">
        {task.quoteStatus === 'pending' && (
          <Button size="sm" className="flex-1 h-9 bg-info hover:bg-info/90 text-white" onClick={onQuote}>
            <FileText className="w-4 h-4 mr-1" />
            立即报价
          </Button>
        )}
        {task.quoteStatus === 'quoting' && (
          <Button size="sm" className="flex-1 h-9 bg-info hover:bg-info/90 text-white" onClick={onQuote}>
            继续填写
          </Button>
        )}
        {task.quoteStatus === 'quoted' && (
          <Button size="sm" variant="outline" className="flex-1 h-9" onClick={onViewDetails}>
            查看报价
          </Button>
        )}
        {task.quoteStatus === 'negotiating' && (
          <Button size="sm" className="flex-1 h-9 bg-info hover:bg-info/90 text-white" onClick={onQuote}>
            进入议价
          </Button>
        )}
        <Button size="sm" variant="ghost" className="h-9 px-3" onClick={onViewDetails}>
          详情
        </Button>
      </div>
    </div>
  );
}
