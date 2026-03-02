import { useState } from 'react';
import { ChevronDown, ChevronRight, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  HotelBranch,
  RoomTypeEntry,
  BREAKFAST_OPTIONS,
  LRA_OPTIONS,
  CANCEL_POLICY_OPTIONS,
  SEASON_OPTIONS,
  PRICE_TYPE_OPTIONS,
  SERVICE_PROMISE_OPTIONS,
} from './types';

interface HotelBranchGroupProps {
  hotel: HotelBranch;
  selected: boolean;
  onSelectHotel: (checked: boolean) => void;
  onUpdateRoom: (roomId: string, updates: Partial<RoomTypeEntry>) => void;
}

export function HotelBranchGroup({
  hotel,
  selected,
  onSelectHotel,
  onUpdateRoom,
}: HotelBranchGroupProps) {
  const [expanded, setExpanded] = useState(false);
  const filledCount = hotel.roomTypes.filter((r) => r.priceType === 'discount' ? !!r.discountRate : !!r.agreementPrice).length;
  const totalCount = hotel.roomTypes.length;
  const allFilled = filledCount === totalCount;

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Hotel Header */}
      <div
        className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
          allFilled ? 'bg-emerald-50/60 dark:bg-emerald-950/15' : 'bg-muted/30'
        } hover:bg-muted/50`}
        onClick={() => setExpanded(!expanded)}
      >
        <Checkbox
          checked={selected}
          onCheckedChange={onSelectHotel}
          onClick={(e) => e.stopPropagation()}
        />
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
        <Building2 className="w-4 h-4 text-primary shrink-0" />
        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className="font-medium text-sm truncate">{hotel.branchName}</span>
          <Badge variant="outline" className="text-xs shrink-0">{hotel.city}</Badge>
          <Badge variant="secondary" className="text-xs shrink-0">{hotel.starLevel}</Badge>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {allFilled ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          ) : (
            <AlertCircle className="w-4 h-4 text-muted-foreground/50" />
          )}
          <span className="text-xs text-muted-foreground">
            {filledCount}/{totalCount} 房型
          </span>
        </div>
      </div>

      {/* Room Types */}
      {expanded && (
        <div className="border-t">
          {/* Column Headers */}
          <div className="grid grid-cols-[160px_1fr_repeat(5,1fr)] gap-3 px-6 py-2 bg-muted/40 text-xs text-muted-foreground font-medium border-b">
            <div>房型</div>
            <div>价格类型 / 报价</div>
            <div>早餐</div>
            <div>LRA</div>
            <div>取消政策</div>
            <div>季节</div>
            <div></div>
          </div>
          <div className="divide-y">
            {hotel.roomTypes.map((room) => (
              <RoomTypeRow
                key={room.id}
                room={room}
                onUpdate={(u) => onUpdateRoom(room.id, u)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RoomTypeRow({
  room,
  onUpdate,
}: {
  room: RoomTypeEntry;
  onUpdate: (u: Partial<RoomTypeEntry>) => void;
}) {
  const isDiscount = room.priceType === 'discount';
  const isFilled = isDiscount ? !!room.discountRate : !!room.agreementPrice;

  const togglePromise = (value: string) => {
    const current = room.servicePromises || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onUpdate({ servicePromises: next });
  };

  return (
    <div
      className={`px-6 py-3 space-y-2.5 ${
        isFilled ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : 'bg-background'
      }`}
    >
      {/* Row 1: Core fields — aligned grid */}
      <div className="grid grid-cols-[160px_1fr_repeat(5,1fr)] gap-3 items-center">
        {/* Room type */}
        <div className="flex items-center gap-2">
          <div
            className={`w-1 h-9 rounded-full shrink-0 ${
              isFilled ? 'bg-emerald-400' : 'bg-muted-foreground/20'
            }`}
          />
          <div className="min-w-0">
            <div className="font-medium text-sm truncate">{room.roomType}</div>
            <div className="text-xs text-muted-foreground">¥{room.rackPrice}</div>
          </div>
        </div>

        {/* Price Type + Price Input combined */}
        <div className="flex items-center gap-2">
          <Select value={room.priceType} onValueChange={(v) => onUpdate({ priceType: v as any })}>
            <SelectTrigger className="h-9 text-xs w-24 shrink-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRICE_TYPE_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isDiscount ? (
            <div className="relative flex-1">
              <Input
                value={room.discountRate}
                onChange={(e) =>
                  onUpdate({ discountRate: e.target.value, filled: !!e.target.value })
                }
                placeholder="折扣率"
                className={`h-9 text-sm pr-6 ${
                  isFilled
                    ? 'border-emerald-300 dark:border-emerald-800'
                    : 'border-dashed'
                }`}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
            </div>
          ) : (
            <Input
              value={room.agreementPrice}
              onChange={(e) =>
                onUpdate({ agreementPrice: e.target.value, filled: !!e.target.value })
              }
              placeholder="协议价 ¥"
              className={`h-9 text-sm flex-1 ${
                isFilled
                  ? 'border-emerald-300 dark:border-emerald-800'
                  : 'border-dashed'
              }`}
            />
          )}
        </div>

        {/* Breakfast */}
        <Select value={room.breakfast} onValueChange={(v) => onUpdate({ breakfast: v as any })}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BREAKFAST_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* LRA */}
        <Select value={room.lra} onValueChange={(v) => onUpdate({ lra: v as any })}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LRA_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Cancel Policy */}
        <Select value={room.cancelPolicy} onValueChange={(v) => onUpdate({ cancelPolicy: v as any })}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CANCEL_POLICY_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Season */}
        <Select value={room.season} onValueChange={(v) => onUpdate({ season: v as any })}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SEASON_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Row 2: Blackout dates + Service promises — same grid offset */}
      <div className="grid grid-cols-[160px_1fr] gap-3 items-start">
        <div />
        <div className="flex items-start gap-6">
          <div className="space-y-1 shrink-0 w-48">
            <label className="text-xs text-muted-foreground">不适用日期</label>
            <Input
              value={room.blackoutDates}
              onChange={(e) => onUpdate({ blackoutDates: e.target.value })}
              placeholder="如: 春节/国庆/展会期"
              className="h-8 text-xs"
            />
          </div>
          <div className="space-y-1 flex-1">
            <label className="text-xs text-muted-foreground">服务承诺</label>
            <div className="flex flex-wrap gap-1.5">
              {SERVICE_PROMISE_OPTIONS.map((opt) => {
                const active = (room.servicePromises || []).includes(opt.value);
                return (
                  <Badge
                    key={opt.value}
                    variant={active ? 'default' : 'outline'}
                    className={`cursor-pointer text-xs transition-colors ${
                      active ? '' : 'opacity-50 hover:opacity-100'
                    }`}
                    onClick={() => togglePromise(opt.value)}
                  >
                    {opt.label}
                  </Badge>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
