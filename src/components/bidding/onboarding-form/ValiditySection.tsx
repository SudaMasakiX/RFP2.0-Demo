import { Badge } from '@/components/ui/badge';
import { Calendar, Sun, CalendarX, Clock, Star, ShieldCheck, Globe, BarChart3, Percent, Baby, CarFront } from 'lucide-react';
import type { OnboardingFormData } from './types';

const SERVICE_PROMISE_LABELS: Record<string, string> = {
  free_upgrade: '免费升房',
  late_checkout: '延迟退房',
  welcome_fruit: '欢迎水果',
  free_minibar: '免费迷你吧',
  airport_transfer: '接送机',
  meeting_room: '免费会议室',
  laundry: '免费洗衣',
  gym_spa: '健身/SPA',
};

interface ValiditySectionProps {
  data: OnboardingFormData;
}

export function ValiditySection({ data }: ValiditySectionProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Calendar className="w-5 h-5 text-muted-foreground" />
        <div>
          <h2 className="text-lg font-semibold text-foreground">协议期与规则</h2>
          <p className="text-sm text-muted-foreground mt-0.5">有效期、季节、担保与预订规则</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 p-5 bg-muted/20 rounded-lg border border-border/50">
        {/* 协议有效期 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground">协议有效期</div>
          <div className="text-sm font-semibold">
            {data.validityPeriod.from} 至 {data.validityPeriod.to}
          </div>
        </div>

        {/* Season 定义 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5" />
            Season
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.seasons.length > 0 ? (
              data.seasons.map((s, idx) => (
                <Badge key={idx} variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 font-medium text-xs py-0.5 px-2">
                  {s.name}：{s.from} ~ {s.to}
                </Badge>
              ))
            ) : (
              <span className="text-muted-foreground text-sm">无</span>
            )}
          </div>
        </div>

        {/* 不适用日期 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <CalendarX className="w-3.5 h-3.5" />
            不适用日期
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.blackoutDates.length > 0 ? (
              data.blackoutDates.map((date, idx) => (
                <Badge key={idx} variant="outline" className="bg-muted/50 text-muted-foreground border-border text-xs font-medium py-0.5 px-2">
                  {date}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">无</span>
            )}
          </div>
        </div>

        {/* 入离政策 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            入离政策
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">入住</span>{' '}
            <span className="font-semibold">{data.checkInTime}</span>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-muted-foreground">离店</span>{' '}
            <span className="font-semibold">{data.checkOutTime}</span>
          </div>
        </div>

        {/* 担保政策 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            担保政策
          </div>
          <div className="text-sm font-semibold">{data.guaranteePolicy}</div>
        </div>

        {/* 预订渠道 */}
        <div className="space-y-1.5">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            预订渠道
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.bookingChannels.map((ch, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs py-0.5 px-2 font-medium">
                {ch}
              </Badge>
            ))}
          </div>
        </div>

        {/* 最低保证间夜 & 佣金 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              最低保证间夜
            </div>
            <div className="text-sm font-semibold">{data.minRoomNights} 间夜/年</div>
          </div>
          <div className="space-y-1.5">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5" />
              佣金/返佣
            </div>
            <div className="text-sm font-semibold">{data.commissionRate}</div>
          </div>
        </div>

        {/* 儿童政策 & 停车政策 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Baby className="w-3.5 h-3.5" />
              儿童政策
            </div>
            <div className="text-sm font-semibold">{data.childrenPolicy}</div>
          </div>
          <div className="space-y-1.5">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <CarFront className="w-3.5 h-3.5" />
              停车政策
            </div>
            <div className="text-sm font-semibold">{data.parkingPolicy}</div>
          </div>
        </div>

        {/* 服务承诺 */}
        {data.servicePromises && data.servicePromises.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5" />
              服务承诺
            </div>
            <div className="flex flex-wrap gap-1.5">
              {data.servicePromises.map((key) => (
                <Badge key={key} variant="outline" className="text-xs py-0.5 px-2 font-medium bg-primary/5 text-primary border-primary/20">
                  {SERVICE_PROMISE_LABELS[key] || key}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}