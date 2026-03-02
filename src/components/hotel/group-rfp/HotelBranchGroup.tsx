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
  const filledCount = hotel.roomTypes.filter((r) => !!r.agreementPrice).length;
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
        {expanded ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
        <Building2 className="w-4 h-4 text-primary shrink-0" />
        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className="font-medium text-sm truncate">{hotel.branchName}</span>
          <Badge variant="outline" className="text-xs shrink-0">{hotel.city}</Badge>
          <Badge variant="secondary" className="text-xs shrink-0">{hotel.starLevel}</Badge>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {allFilled ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-muted-foreground/50" />}
          <span className="text-xs text-muted-foreground">{filledCount}/{totalCount} 房型</span>
        </div>
      </div>

      {/* Room Types */}
      {expanded && (
        <div className="border-t divide-y">
          {hotel.roomTypes.map((room) => (
            <RoomTypeRow key={room.id} room={room} onUpdate={(u) => onUpdateRoom(room.id, u)} />
          ))}
        </div>
      )}
    </div>
  );
}

function RoomTypeRow({ room, onUpdate }: { room: RoomTypeEntry; onUpdate: (u: Partial<RoomTypeEntry>) => void }) {
  const isFilled = !!room.agreementPrice;

  const togglePromise = (value: string) => {
    const current = room.servicePromises || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onUpdate({ servicePromises: next });
  };

  return (
    <div className={`px-6 py-4 space-y-3 ${isFilled ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : 'bg-background'}`}>
      {/* Row 1: Core fields */}
      <div className="flex items-end gap-4 flex-wrap">
        <div className="flex items-center gap-2 w-40 shrink-0">
          <div className={`w-1.5 h-8 rounded-full ${isFilled ? 'bg-emerald-400' : 'bg-muted-foreground/20'}`} />
          <div>
            <div className="font-medium text-sm">{room.roomType}</div>
            <div className="text-xs text-muted-foreground">门市价 ¥{room.rackPrice}</div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">协议价 (¥)</label>
          <Input
            value={room.agreementPrice}
            onChange={(e) => onUpdate({ agreementPrice: e.target.value, filled: !!e.target.value })}
            placeholder="填写协议价"
            className={`h-9 w-28 text-sm ${isFilled ? 'border-emerald-300 dark:border-emerald-800' : 'border-dashed'}`}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">早餐</label>
          <Select value={room.breakfast} onValueChange={(v) => onUpdate({ breakfast: v as any })}>
            <SelectTrigger className="h-9 w-24 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {BREAKFAST_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">LRA</label>
          <Select value={room.lra} onValueChange={(v) => onUpdate({ lra: v as any })}>
            <SelectTrigger className="h-9 w-24 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {LRA_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">取消政策</label>
          <Select value={room.cancelPolicy} onValueChange={(v) => onUpdate({ cancelPolicy: v as any })}>
            <SelectTrigger className="h-9 w-32 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {CANCEL_POLICY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">季节</label>
          <Select value={room.season} onValueChange={(v) => onUpdate({ season: v as any })}>
            <SelectTrigger className="h-9 w-24 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {SEASON_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2: Blackout dates + Service promises */}
      <div className="flex items-start gap-4 flex-wrap pl-8">
        <div className="space-y-1 shrink-0">
          <label className="text-xs text-muted-foreground">不适用日期</label>
          <Input
            value={room.blackoutDates}
            onChange={(e) => onUpdate({ blackoutDates: e.target.value })}
            placeholder="如: 春节/国庆/展会期"
            className="h-9 w-48 text-sm"
          />
        </div>

        <div className="space-y-1.5 flex-1 min-w-[200px]">
          <label className="text-xs text-muted-foreground">服务承诺</label>
          <div className="flex flex-wrap gap-1.5">
            {SERVICE_PROMISE_OPTIONS.map((opt) => {
              const active = (room.servicePromises || []).includes(opt.value);
              return (
                <Badge
                  key={opt.value}
                  variant={active ? 'default' : 'outline'}
                  className={`cursor-pointer text-xs transition-colors ${
                    active ? '' : 'opacity-60 hover:opacity-100'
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
  );
}
