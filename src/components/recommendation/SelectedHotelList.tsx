import { useState } from 'react';
import { X, ShoppingCart, ChevronDown, ChevronUp, Send } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { RecommendedHotel } from './RecommendedHotelCard';

interface SelectedHotelListProps {
  hotels: RecommendedHotel[];
  onRemove: (hotelId: string) => void;
  onSubmit: () => void;
  className?: string;
}

export function SelectedHotelList({ hotels, onRemove, onSubmit, className }: SelectedHotelListProps) {
  const [expanded, setExpanded] = useState(true);

  if (hotels.length === 0) return null;

  return (
    <div className={cn(
      'fixed bottom-6 right-6 w-[360px] bg-card border border-border rounded-xl shadow-lg z-50 animate-fade-in',
      className
    )}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-border cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">已选清单</span>
          <Badge className="bg-primary text-primary-foreground text-xs">
            {hotels.length}
          </Badge>
        </div>
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        )}
      </div>

      {/* List */}
      {expanded && (
        <>
          <div className="max-h-[240px] overflow-y-auto p-2 space-y-1">
            {hotels.map((hotel) => (
              <div key={hotel.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{hotel.name}</div>
                  <div className="text-xs text-muted-foreground">{hotel.poi} · {hotel.price}/晚</div>
                </div>
                <button
                  className="w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-destructive/10 transition-all"
                  onClick={() => onRemove(hotel.id)}
                >
                  <X className="w-3 h-3 text-destructive" />
                </button>
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="p-3 border-t border-border">
            <Button className="w-full" onClick={onSubmit}>
              <Send className="w-4 h-4 mr-2" />
              批量添加到项目 ({hotels.length})
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
