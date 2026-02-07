import { Building2, MapPin, Flame, Star, BedDouble, TrendingUp, ShieldCheck, Plus, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface RecommendedHotel {
  id: string;
  name: string;
  brand?: string;
  starRating: number;
  distance: string;
  heatScore: number;
  rating: number;
  price: string;
  poi: string;
  roomCount: number;
  potentialNights: number;
  competitiveScore: number;
  complianceScore: number;
  tags: string[];
  isReplacement?: boolean;
  replacesHotel?: string;
  latitude: number;
  longitude: number;
}

interface RecommendedHotelCardProps {
  hotel: RecommendedHotel;
  onAddToList?: (hotel: RecommendedHotel) => void;
  onViewDetail?: (hotel: RecommendedHotel) => void;
  isSelected?: boolean;
  className?: string;
}

function getHeatColor(score: number) {
  if (score >= 90) return 'bg-destructive/10 text-destructive';
  if (score >= 75) return 'bg-warning/10 text-warning';
  return 'bg-muted text-muted-foreground';
}

function getScoreColor(score: number) {
  if (score >= 85) return 'text-success';
  if (score >= 70) return 'text-warning';
  return 'text-destructive';
}

export function RecommendedHotelCard({
  hotel,
  onAddToList,
  onViewDetail,
  isSelected,
  className,
}: RecommendedHotelCardProps) {
  return (
    <div className={cn(
      'bg-card rounded-xl border border-border p-4 hover:shadow-md hover:border-primary/30 transition-all group',
      isSelected && 'border-primary ring-1 ring-primary/20 shadow-md',
      hotel.isReplacement && 'border-l-4 border-l-success',
      className
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-muted flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-sm truncate">{hotel.name}</h4>
              {hotel.isReplacement && (
                <Badge variant="outline" className="text-xs border-success/30 text-success bg-success/5 shrink-0">
                  替换推荐
                </Badge>
              )}
            </div>
            {hotel.brand && (
              <span className="text-xs text-muted-foreground">{hotel.brand}</span>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{hotel.poi}</span>
              <span>·</span>
              <span className="shrink-0">{hotel.distance}</span>
            </div>
          </div>
        </div>
        <Badge className={cn('shrink-0 ml-2', getHeatColor(hotel.heatScore))}>
          <Flame className="w-3 h-3 mr-1" />
          {hotel.heatScore}
        </Badge>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-2 mb-3 p-2.5 rounded-lg bg-muted/30">
        <div className="text-center">
          <div className="flex items-center justify-center gap-0.5 mb-0.5">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span className="text-sm font-semibold">{hotel.rating}</span>
          </div>
          <span className="text-[10px] text-muted-foreground">评分</span>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-primary">{hotel.price}</div>
          <span className="text-[10px] text-muted-foreground">均价/晚</span>
        </div>
        <div className="text-center">
          <div className={cn('text-sm font-semibold', getScoreColor(hotel.competitiveScore))}>
            {hotel.competitiveScore}
          </div>
          <span className="text-[10px] text-muted-foreground">竞争力</span>
        </div>
        <div className="text-center">
          <div className={cn('text-sm font-semibold', getScoreColor(hotel.complianceScore))}>
            {hotel.complianceScore}
          </div>
          <span className="text-[10px] text-muted-foreground">履约力</span>
        </div>
      </div>

      {/* Tags */}
      {hotel.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {hotel.tags.map((tag, i) => (
            <Badge key={i} variant="secondary" className="text-[10px] px-1.5 py-0">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Potential + Replacement info */}
      <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <BedDouble className="w-3.5 h-3.5" />
          预估 <strong className="text-foreground">{hotel.potentialNights}</strong> 间夜
        </span>
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" />
          {hotel.roomCount}间房
        </span>
      </div>

      {hotel.isReplacement && hotel.replacesHotel && (
        <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-success/5 border border-success/10 text-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" />
          <span>替换低履约酒店: <strong>{hotel.replacesHotel}</strong></span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          className="text-xs h-7"
          onClick={() => onViewDetail?.(hotel)}
        >
          查看详情
          <ChevronRight className="w-3 h-3 ml-0.5" />
        </Button>
        <Button
          size="sm"
          className="h-7 text-xs"
          onClick={() => onAddToList?.(hotel)}
        >
          <Plus className="w-3 h-3 mr-1" />
          加入清单
        </Button>
      </div>
    </div>
  );
}
