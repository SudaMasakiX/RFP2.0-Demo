import { cn } from '@/lib/utils';
import { MapPin, Flame, Clock, ChevronRight, BedDouble } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from './StatusBadge';

interface OpportunityCardProps {
  enterpriseName: string;
  distance: string;
  heatScore: number;
  potentialNights: number;
  status: 'pending-quote' | 'quoting' | 'quoted' | 'negotiating';
  deadline: string;
  onAction?: () => void;
  className?: string;
}

const statusToActionLabel: Record<string, string> = {
  'pending-quote': '立即报价',
  'quoting': '继续填写',
  'quoted': '查看详情',
  'negotiating': '进入议价',
};

const statusToBadge: Record<string, string> = {
  'pending-quote': 'pending-sign',
  'quoting': 'negotiating',
  'quoted': 'completed',
  'negotiating': 'negotiating',
};

export function OpportunityCard({
  enterpriseName,
  distance,
  heatScore,
  potentialNights,
  status,
  deadline,
  onAction,
  className,
}: OpportunityCardProps) {
  return (
    <div className={cn(
      'bg-card rounded-xl border border-border p-4 hover:shadow-card-hover hover:border-primary/20 transition-all group',
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-sm">{enterpriseName}</h4>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {distance}
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3 h-3 text-warning" />
              热度 {heatScore}
            </span>
          </div>
        </div>
        <StatusBadge status={statusToBadge[status] as any} size="sm" />
      </div>

      <div className="flex items-center gap-4 mb-3 text-sm">
        <div className="flex items-center gap-1.5">
          <BedDouble className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">{potentialNights}</span>
          <span className="text-muted-foreground text-xs">间夜潜力</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          截止 {deadline}
        </div>
        <Button 
          size="sm" 
          onClick={onAction}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {statusToActionLabel[status]}
          <ChevronRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  );
}
