import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Trash2, AlertTriangle, Bed } from 'lucide-react';
import type { RoomTypePricing } from './types';
import { CANCELLATION_POLICIES } from './types';

interface RoomPricingCardProps {
  room: RoomTypePricing;
  hasSeasons: boolean;
  rfpRequirements?: {
    requiresLRA: boolean;
    requiresDoubleBreakfast: boolean;
  };
  onUpdate: (updates: Partial<RoomTypePricing>) => void;
  onRemove: () => void;
  highlighted?: boolean;
}

export function RoomPricingCard({
  room,
  hasSeasons,
  rfpRequirements,
  onUpdate,
  onRemove,
  highlighted,
}: RoomPricingCardProps) {
  const hasConflict =
    rfpRequirements &&
    ((rfpRequirements.requiresLRA && !room.lraEnabled) ||
      (rfpRequirements.requiresDoubleBreakfast && room.baseBreakfast !== 'double'));

  return (
    <div
      className={cn(
        'border rounded-lg p-5 space-y-5 transition-all duration-300',
        hasConflict
          ? 'border-destructive bg-destructive/5'
          : 'border-border',
        highlighted && 'ring-2 ring-primary/50 animate-pulse'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bed className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <Input
              value={room.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              className="h-10 text-lg font-semibold border-0 p-0 focus-visible:ring-0"
              placeholder="房型名称"
            />
            <Select
              value={room.physicalRoomType}
              onValueChange={(v) => onUpdate({ physicalRoomType: v })}
            >
              <SelectTrigger className="h-8 text-sm border-0 p-0 w-auto text-muted-foreground">
                <SelectValue placeholder="绑定物理房型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard-king">标准大床房</SelectItem>
                <SelectItem value="deluxe-king">豪华大床房</SelectItem>
                <SelectItem value="executive-twin">行政双床房</SelectItem>
                <SelectItem value="suite">套房</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {hasConflict && (
            <Badge variant="destructive" className="gap-1.5 text-sm py-1">
              <AlertTriangle className="w-4 h-4" />
              不达标
            </Badge>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 text-muted-foreground hover:text-destructive"
            onClick={onRemove}
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Pricing Matrix */}
      <div className="space-y-4">
        {/* Base Price Row */}
        <div className="flex items-center gap-5 p-4 bg-muted/30 rounded-lg">
          <Label className="w-28 text-sm font-semibold">基础协议价</Label>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-base">¥</span>
            <Input
              type="number"
              value={room.basePrice}
              onChange={(e) => onUpdate({ basePrice: e.target.value })}
              className="w-28 h-11 text-base"
              placeholder="500"
            />
          </div>
          <Select
            value={room.baseBreakfast}
            onValueChange={(v: 'none' | 'single' | 'double') => onUpdate({ baseBreakfast: v })}
          >
            <SelectTrigger className="w-28 h-11 text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">无早</SelectItem>
              <SelectItem value="single">单早</SelectItem>
              <SelectItem value="double">双早</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Season Price Row (only show if seasons exist) */}
        {hasSeasons && (
          <div className="flex items-center gap-5 p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-900">
            <Label className="w-28 text-sm font-semibold text-amber-700 dark:text-amber-400">
              旺季价格
            </Label>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-base">¥</span>
              <Input
                type="number"
                value={room.seasonPrice}
                onChange={(e) => onUpdate({ seasonPrice: e.target.value })}
                className="w-28 h-11 text-base"
                placeholder="680"
              />
            </div>
            <Select
              value={room.seasonBreakfast}
              onValueChange={(v: 'none' | 'single' | 'double') =>
                onUpdate({ seasonBreakfast: v })
              }
            >
              <SelectTrigger className="w-28 h-11 text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">无早</SelectItem>
                <SelectItem value="single">单早</SelectItem>
                <SelectItem value="double">双早</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Toggles & Policies */}
      <div className="flex flex-wrap items-center gap-8 pt-4 border-t">
        <div className="flex items-center gap-4">
          <Switch
            checked={room.lraEnabled}
            onCheckedChange={(checked) => onUpdate({ lraEnabled: checked })}
            className="scale-110"
          />
          <Label className="text-base cursor-pointer">LRA 承诺</Label>
          {room.lraEnabled && (
            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-sm py-1">
              最后一间房保证
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm text-muted-foreground">退改政策</Label>
          <Select
            value={room.cancellationPolicy}
            onValueChange={(v) => onUpdate({ cancellationPolicy: v })}
          >
            <SelectTrigger className="w-56 h-11 text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CANCELLATION_POLICIES.map((policy) => (
                <SelectItem key={policy.value} value={policy.value}>
                  {policy.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
