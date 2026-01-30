import { Badge } from '@/components/ui/badge';
import { Calendar, Sun, CalendarX, Clock } from 'lucide-react';
import type { OnboardingFormData } from './types';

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
      
      <h4 className="text-base font-semibold flex items-center gap-2 text-foreground sr-only">
        <Calendar className="w-5 h-5 text-muted-foreground" />
        协议期与规则
      </h4>
      
      <div className="grid grid-cols-1 gap-5 p-5 bg-muted/20 rounded-lg border border-border/50">
        {/* 协议有效期 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">协议有效期</div>
          <div className="text-base font-semibold">
            {data.validityPeriod.from} 至 {data.validityPeriod.to}
          </div>
        </div>

        {/* 旺季定义 */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Sun className="w-4 h-4" />
            旺季定义
          </div>
          <div className="text-base font-semibold">
            {data.season ? (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 font-medium text-sm py-1 px-3">
                {data.season.from} ~ {data.season.to}
              </Badge>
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
      </div>
    </div>
  );
}
