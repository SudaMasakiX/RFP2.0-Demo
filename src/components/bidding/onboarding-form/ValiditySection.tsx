import { Badge } from '@/components/ui/badge';
import { Calendar, Sun, CalendarX, Clock, Star } from 'lucide-react';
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
          <p className="text-sm text-muted-foreground mt-0.5">有效期、旺季与不适用日期</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-5 p-5 bg-muted/20 rounded-lg border border-border/50">
        {/* 协议有效期 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">协议有效期</div>
          <div className="text-base font-semibold">
            {data.validityPeriod.from} 至 {data.validityPeriod.to}
          </div>
        </div>

        {/* Season 定义 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Sun className="w-4 h-4" />
            Season
          </div>
          <div className="flex flex-wrap gap-2">
            {data.seasons.length > 0 ? (
              data.seasons.map((s, idx) => (
                <Badge key={idx} variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 font-medium text-sm py-1 px-3">
                  {s.name}：{s.from} ~ {s.to}
                </Badge>
              ))
            ) : (
              <span className="text-muted-foreground">无</span>
            )}
          </div>
        </div>

        {/* 不适用日期 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <CalendarX className="w-4 h-4" />
            不适用日期
          </div>
          <div className="flex flex-wrap gap-2">
            {data.blackoutDates.length > 0 ? (
              data.blackoutDates.map((date, idx) => (
                <Badge 
                  key={idx} 
                  variant="outline" 
                  className="bg-muted/50 text-muted-foreground border-border text-sm font-medium py-1 px-3"
                >
                  {date}
                </Badge>
              ))
            ) : (
              <span className="text-base text-muted-foreground">无</span>
            )}
          </div>
        </div>

        {/* 入离政策 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            入离政策
          </div>
          <div className="text-base">
            <span className="text-muted-foreground">最早入住</span>{' '}
            <span className="font-semibold">{data.checkInTime}</span>
            <span className="mx-3 text-muted-foreground">/</span>
            <span className="text-muted-foreground">最晚离店</span>{' '}
            <span className="font-semibold">{data.checkOutTime}</span>
          </div>
        </div>

        {/* 服务承诺 */}
        {data.servicePromises && data.servicePromises.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Star className="w-4 h-4" />
              服务承诺
            </div>
            <div className="flex flex-wrap gap-2">
              {data.servicePromises.map((key) => (
                <Badge key={key} variant="outline" className="text-sm py-1 px-3 font-medium bg-primary/5 text-primary border-primary/20">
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