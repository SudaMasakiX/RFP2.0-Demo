import { Badge } from '@/components/ui/badge';
import { Calendar, Sun, CalendarX, Clock } from 'lucide-react';
import type { OnboardingFormData } from './types';

interface ValiditySectionProps {
  data: OnboardingFormData;
}

export function ValiditySection({ data }: ValiditySectionProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium flex items-center gap-2 text-foreground">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        协议期与规则
      </h4>
      
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 p-4 bg-muted/20 rounded-lg border border-border/50">
        {/* 协议有效期 */}
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground">协议有效期</div>
          <div className="text-sm font-medium">
            {data.validityPeriod.from} 至 {data.validityPeriod.to}
          </div>
        </div>

        {/* 旺季定义 */}
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Sun className="w-3 h-3" />
            旺季定义
          </div>
          <div className="text-sm font-medium">
            {data.season ? (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 font-normal">
                {data.season.from} ~ {data.season.to}
              </Badge>
            ) : (
              <span className="text-muted-foreground">无</span>
            )}
          </div>
        </div>

        {/* 不适用日期 */}
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <CalendarX className="w-3 h-3" />
            不适用日期
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.blackoutDates.length > 0 ? (
              data.blackoutDates.map((date, idx) => (
                <Badge 
                  key={idx} 
                  variant="outline" 
                  className="bg-muted/50 text-muted-foreground border-border text-xs font-normal"
                >
                  {date}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">无</span>
            )}
          </div>
        </div>

        {/* 入离政策 */}
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            入离政策
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">最早入住</span>{' '}
            <span className="font-medium">{data.checkInTime}</span>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-muted-foreground">最晚离店</span>{' '}
            <span className="font-medium">{data.checkOutTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
