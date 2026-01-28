import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ComparisonRow } from './ComparisonRow';
import { DollarSign, AlertTriangle } from 'lucide-react';
import type { RenewalComparisonData, RoomTypeComparison } from './types';
import { BREAKFAST_LABELS } from './types';

interface PriceBenefitSectionProps {
  data: RenewalComparisonData;
  onRoomChange: (
    roomId: string,
    field: 'basePrice' | 'seasonPrice' | 'breakfast' | 'lra',
    value: number | string | boolean
  ) => void;
}

export function PriceBenefitSection({ data, onRoomChange }: PriceBenefitSectionProps) {
  const getPriceChangeType = (oldVal: number, newVal: number) => {
    if (newVal > oldVal) return 'price-increase';
    if (newVal < oldVal) return 'price-decrease';
    return 'none';
  };

  const getBreakfastChangeType = (oldVal: string, newVal: string) => {
    const rank = { none: 0, single: 1, double: 2 };
    if (rank[newVal as keyof typeof rank] < rank[oldVal as keyof typeof rank]) return 'benefit-downgrade';
    if (rank[newVal as keyof typeof rank] > rank[oldVal as keyof typeof rank]) return 'benefit-upgrade';
    return 'none';
  };

  const formatPriceDiff = (oldVal: number, newVal: number) => {
    const diff = newVal - oldVal;
    if (diff === 0) return null;
    return diff > 0 ? `涨价 ¥${diff}` : `降价 ¥${Math.abs(diff)}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b">
        <DollarSign className="w-4 h-4 text-muted-foreground" />
        <h3 className="font-semibold text-sm">核心权益与价格</h3>
        <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/30">
          <AlertTriangle className="w-3 h-3 mr-1" />
          敏感区
        </Badge>
      </div>

      {/* Header Row */}
      <div className="grid grid-cols-[160px_1fr_1fr_auto] gap-3 py-2 text-xs font-medium text-muted-foreground border-b">
        <div>字段</div>
        <div>2025 协议条款</div>
        <div>2026 续约条款</div>
        <div className="w-28 text-right">变更状态</div>
      </div>

      {data.roomTypes.map((room) => (
        <div key={room.id} className="space-y-0">
          {/* Room Header */}
          <div className="bg-muted/50 rounded-t-lg px-4 py-2 mt-4">
            <span className="font-medium text-sm">{room.name}</span>
          </div>

          {/* Base Price */}
          <ComparisonRow
            label="基础协议价"
            oldValue={`¥${room.basePrice.old}`}
            newValue={
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">¥</span>
                <Input
                  type="number"
                  value={room.basePrice.new}
                  onChange={(e) => onRoomChange(room.id, 'basePrice', Number(e.target.value))}
                  className="h-8 text-sm w-24"
                />
              </div>
            }
            changeType={getPriceChangeType(room.basePrice.old, room.basePrice.new)}
            changeLabel={formatPriceDiff(room.basePrice.old, room.basePrice.new) || undefined}
          />

          {/* Season Price */}
          <ComparisonRow
            label="旺季价格"
            oldValue={`¥${room.seasonPrice.old}`}
            newValue={
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">¥</span>
                <Input
                  type="number"
                  value={room.seasonPrice.new}
                  onChange={(e) => onRoomChange(room.id, 'seasonPrice', Number(e.target.value))}
                  className="h-8 text-sm w-24"
                />
              </div>
            }
            changeType={getPriceChangeType(room.seasonPrice.old, room.seasonPrice.new)}
            changeLabel={formatPriceDiff(room.seasonPrice.old, room.seasonPrice.new) || undefined}
          />

          {/* Breakfast */}
          <ComparisonRow
            label="早餐政策"
            oldValue={BREAKFAST_LABELS[room.breakfast.old]}
            newValue={
              <Select
                value={room.breakfast.new}
                onValueChange={(value) => onRoomChange(room.id, 'breakfast', value)}
              >
                <SelectTrigger className="h-8 w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">无早</SelectItem>
                  <SelectItem value="single">单早</SelectItem>
                  <SelectItem value="double">双早</SelectItem>
                </SelectContent>
              </Select>
            }
            changeType={getBreakfastChangeType(room.breakfast.old, room.breakfast.new)}
            changeLabel={
              room.breakfast.old !== room.breakfast.new
                ? getBreakfastChangeType(room.breakfast.old, room.breakfast.new) === 'benefit-downgrade'
                  ? '权益受损'
                  : '权益提升'
                : undefined
            }
          />

          {/* LRA */}
          <ComparisonRow
            label="LRA 保证"
            oldValue={room.lra.old ? '✓ 是' : '✗ 否'}
            newValue={
              <div className="flex items-center gap-2">
                <Switch
                  checked={room.lra.new}
                  onCheckedChange={(checked) => onRoomChange(room.id, 'lra', checked)}
                />
                <span className="text-sm">{room.lra.new ? '是' : '否'}</span>
              </div>
            }
            changeType={
              room.lra.old !== room.lra.new
                ? room.lra.old && !room.lra.new
                  ? 'benefit-downgrade'
                  : 'benefit-upgrade'
                : 'none'
            }
            changeLabel={
              room.lra.old !== room.lra.new
                ? room.lra.old && !room.lra.new
                  ? 'LRA 取消'
                  : 'LRA 新增'
                : undefined
            }
          />
        </div>
      ))}
    </div>
  );
}
