import { useState } from 'react';
import { ChevronDown, ChevronRight, Building2, CheckCircle2, AlertCircle, Clock, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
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

type ReviewResult = 'pending' | 'approved' | 'rejected';

interface ReviewHotelBranch extends HotelBranch {
  reviewResult: ReviewResult;
}

interface HotelBranchReviewGroupProps {
  hotel: ReviewHotelBranch;
  onReview: (result: ReviewResult) => void;
}

const reviewConfig: Record<ReviewResult, { label: string; icon: React.ReactNode; className: string }> = {
  pending: { label: '待审核', icon: <Clock className="w-3.5 h-3.5" />, className: 'text-amber-600' },
  approved: { label: '审核通过', icon: <CheckCircle2 className="w-3.5 h-3.5" />, className: 'text-emerald-600' },
  rejected: { label: '已驳回', icon: <XCircle className="w-3.5 h-3.5" />, className: 'text-destructive' },
};

export type { ReviewHotelBranch, ReviewResult };

export function HotelBranchReviewGroup({ hotel, onReview }: HotelBranchReviewGroupProps) {
  const [expanded, setExpanded] = useState(false);
  const filledCount = hotel.roomTypes.filter((r) => r.priceType === 'discount' ? !!r.discountRate : !!r.agreementPrice).length;
  const totalCount = hotel.roomTypes.length;
  const rc = reviewConfig[hotel.reviewResult];

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Hotel Header */}
      <div
        className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
          hotel.reviewResult === 'approved'
            ? 'bg-emerald-50/60 dark:bg-emerald-950/15'
            : hotel.reviewResult === 'rejected'
            ? 'bg-destructive/5'
            : 'bg-muted/30'
        } hover:bg-muted/50`}
        onClick={() => setExpanded(!expanded)}
      >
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
        <div className="flex items-center gap-3 shrink-0">
          <span className={`inline-flex items-center gap-1 text-xs font-medium ${rc.className}`}>
            {rc.icon}
            {rc.label}
          </span>
          <span className="text-xs text-muted-foreground">
            {filledCount}/{totalCount} 房型
          </span>
          {/* Approve / Reject */}
          <div className="flex items-center gap-2 ml-2" onClick={(e) => e.stopPropagation()}>
            <label className="flex items-center gap-1 text-xs cursor-pointer">
              <Checkbox
                checked={hotel.reviewResult === 'approved'}
                onCheckedChange={(c) => onReview(c ? 'approved' : 'pending')}
                className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
              />
              <span className="text-emerald-700 dark:text-emerald-400">通过</span>
            </label>
            <label className="flex items-center gap-1 text-xs cursor-pointer">
              <Checkbox
                checked={hotel.reviewResult === 'rejected'}
                onCheckedChange={(c) => onReview(c ? 'rejected' : 'pending')}
                className="data-[state=checked]:bg-destructive data-[state=checked]:border-destructive"
              />
              <span className="text-destructive">驳回</span>
            </label>
          </div>
        </div>
      </div>

      {/* Room Types — read only */}
      {expanded && (
        <div className="border-t">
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
              <ReadOnlyRoomRow key={room.id} room={room} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReadOnlyRoomRow({ room }: { room: RoomTypeEntry }) {
  const isDiscount = room.priceType === 'discount';
  const isFilled = isDiscount ? !!room.discountRate : !!room.agreementPrice;

  const priceTypeLabel = PRICE_TYPE_OPTIONS.find((o) => o.value === room.priceType)?.label || '-';
  const breakfastLabel = BREAKFAST_OPTIONS.find((o) => o.value === room.breakfast)?.label || '-';
  const lraLabel = LRA_OPTIONS.find((o) => o.value === room.lra)?.label || '-';
  const cancelLabel = CANCEL_POLICY_OPTIONS.find((o) => o.value === room.cancelPolicy)?.label || '-';
  const seasonLabel = SEASON_OPTIONS.find((o) => o.value === room.season)?.label || '-';

  return (
    <div className={`px-6 py-3 space-y-2.5 ${isFilled ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : 'bg-background'}`}>
      <div className="grid grid-cols-[160px_1fr_repeat(5,1fr)] gap-3 items-center">
        {/* Room type */}
        <div className="flex items-center gap-2">
          <div className={`w-1 h-9 rounded-full shrink-0 ${isFilled ? 'bg-emerald-400' : 'bg-muted-foreground/20'}`} />
          <div className="min-w-0">
            <div className="font-medium text-sm truncate">{room.roomType}</div>
            <div className="text-xs text-muted-foreground">¥{room.rackPrice}</div>
          </div>
        </div>

        {/* Price Type + Price */}
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs shrink-0">{priceTypeLabel}</Badge>
          {isDiscount ? (
            <span className="text-sm font-semibold text-primary">{room.discountRate ? `${room.discountRate}%` : <span className="text-muted-foreground">-</span>}</span>
          ) : (
            <span className="text-sm font-semibold">{room.agreementPrice ? `¥${room.agreementPrice}` : <span className="text-muted-foreground">-</span>}</span>
          )}
        </div>

        <span className="text-sm">{breakfastLabel}</span>
        <span className="text-sm">{lraLabel}</span>
        <span className="text-sm">{cancelLabel}</span>
        <span className="text-sm">{seasonLabel}</span>
      </div>

      {/* Row 2: Blackout + Service promises (read-only) */}
      <div className="grid grid-cols-[160px_1fr] gap-3 items-start">
        <div />
        <div className="flex items-start gap-6">
          {room.blackoutDates && (
            <div className="space-y-1 shrink-0">
              <label className="text-xs text-muted-foreground">不适用日期</label>
              <div className="text-xs font-medium">{room.blackoutDates}</div>
            </div>
          )}
          {room.servicePromises && room.servicePromises.length > 0 && (
            <div className="space-y-1 flex-1">
              <label className="text-xs text-muted-foreground">服务承诺</label>
              <div className="flex flex-wrap gap-1.5">
                {room.servicePromises.map((sp) => {
                  const label = SERVICE_PROMISE_OPTIONS.find((o) => o.value === sp)?.label || sp;
                  return (
                    <Badge key={sp} variant="default" className="text-xs">
                      {label}
                    </Badge>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
