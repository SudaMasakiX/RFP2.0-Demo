import { useState } from 'react';
import { ChevronDown, ChevronRight, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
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
  const filledCount = hotel.roomTypes.filter((r) => !!r.agreementPrice).length;
  const totalCount = hotel.roomTypes.length;
  const allFilled = filledCount === totalCount;

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Hotel Header Row */}
      <div
        className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
          allFilled
            ? 'bg-emerald-50/60 dark:bg-emerald-950/15'
            : 'bg-muted/30'
        } hover:bg-muted/50`}
        onClick={() => setExpanded(!expanded)}
      >
        <Checkbox
          checked={selected}
          onCheckedChange={onSelectHotel}
          onClick={(e) => e.stopPropagation()}
          aria-label={`选择 ${hotel.branchName}`}
        />
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </div>
        <Building2 className="w-4 h-4 text-primary shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm truncate">
              {hotel.branchName}
            </span>
            <Badge variant="outline" className="text-xs shrink-0">
              {hotel.city}
            </Badge>
            <Badge variant="secondary" className="text-xs shrink-0">
              {hotel.starLevel}
            </Badge>
          </div>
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

      {/* Expanded Room Types */}
      {expanded && (
        <div className="border-t divide-y">
          {hotel.roomTypes.map((room) => (
            <RoomTypeRow
              key={room.id}
              room={room}
              onUpdate={(updates) => onUpdateRoom(room.id, updates)}
            />
          ))}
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
  onUpdate: (updates: Partial<RoomTypeEntry>) => void;
}) {
  const isFilled = !!room.agreementPrice;

  return (
    <div
      className={`px-6 py-4 space-y-3 ${
        isFilled
          ? 'bg-emerald-50/30 dark:bg-emerald-950/10'
          : 'bg-background'
      }`}
    >
      {/* Row 1: Room type + core pricing */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 w-44 shrink-0">
          <div
            className={`w-1.5 h-8 rounded-full ${
              isFilled ? 'bg-emerald-400' : 'bg-muted-foreground/20'
            }`}
          />
          <div>
            <div className="font-medium text-sm">{room.roomType}</div>
            <div className="text-xs text-muted-foreground">
              门市价 ¥{room.rackPrice}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">协议价 (¥)</label>
          <Input
            value={room.agreementPrice}
            onChange={(e) =>
              onUpdate({ agreementPrice: e.target.value, filled: !!e.target.value })
            }
            placeholder="填写协议价"
            className={`h-9 w-32 text-sm ${
              isFilled
                ? 'border-emerald-300 dark:border-emerald-800'
                : 'border-dashed'
            }`}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">早餐政策</label>
          <Select
            value={room.breakfast}
            onValueChange={(v) => onUpdate({ breakfast: v as any })}
          >
            <SelectTrigger className="h-9 w-28 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BREAKFAST_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">价格类型</label>
          <Select
            value={room.lra}
            onValueChange={(v) => onUpdate({ lra: v as any })}
          >
            <SelectTrigger className="h-9 w-44 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LRA_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">取消政策</label>
          <Select
            value={room.cancelPolicy}
            onValueChange={(v) => onUpdate({ cancelPolicy: v as any })}
          >
            <SelectTrigger className="h-9 w-36 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CANCEL_POLICY_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2: Extended fields */}
      <div className="flex items-center gap-4 flex-wrap pl-8">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">不使用日</label>
          <Input
            value={room.blackoutDates}
            onChange={(e) => onUpdate({ blackoutDates: e.target.value })}
            placeholder="如: 春节/国庆/展会期"
            className="h-9 w-48 text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">最低入住晚数</label>
          <Input
            value={room.minNights}
            onChange={(e) => onUpdate({ minNights: e.target.value })}
            placeholder="如: 1"
            className="h-9 w-24 text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">佣金比例 (%)</label>
          <Input
            value={room.commission}
            onChange={(e) => onUpdate({ commission: e.target.value })}
            placeholder="如: 10"
            className="h-9 w-24 text-sm"
          />
        </div>

        <div className="space-y-1 flex-1 min-w-[200px]">
          <label className="text-xs text-muted-foreground">备注</label>
          <Input
            value={room.remark}
            onChange={(e) => onUpdate({ remark: e.target.value })}
            placeholder="特殊条款或补充说明"
            className="h-9 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
