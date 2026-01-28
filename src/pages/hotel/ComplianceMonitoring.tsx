import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Generate calendar days for current month
const generateCalendarDays = () => {
  const days = [];
  for (let i = 1; i <= 30; i++) {
    const hasRisk = [5, 12, 18, 23, 27].includes(i);
    const priceStatus = hasRisk ? 'risk' : Math.random() > 0.3 ? 'ok' : 'warning';
    days.push({
      day: i,
      agreementPrice: 580,
      publicPrice: hasRisk ? 520 : priceStatus === 'warning' ? 560 : 620,
      status: priceStatus as 'ok' | 'warning' | 'risk',
      available: Math.random() > 0.1,
    });
  }
  return days;
};

const calendarDays = generateCalendarDays();

const riskAlerts = [
  {
    id: '1',
    date: '2026-02-05',
    type: '价格倒挂',
    description: '协议价高于公开价 ¥60',
    severity: 'high',
    enterprise: '华为技术有限公司',
  },
  {
    id: '2',
    date: '2026-02-12',
    type: 'LRA风险',
    description: '预计房态紧张，可能无法保证LRA',
    severity: 'medium',
    enterprise: '字节跳动科技',
  },
  {
    id: '3',
    date: '2026-02-18',
    type: '价格倒挂',
    description: '协议价高于公开价 ¥45',
    severity: 'high',
    enterprise: '腾讯科技',
  },
  {
    id: '4',
    date: '2026-02-23',
    type: '房态预警',
    description: '剩余可售房间数不足5间',
    severity: 'medium',
    enterprise: '全部企业',
  },
  {
    id: '5',
    date: '2026-02-27',
    type: '价格倒挂',
    description: '协议价高于公开价 ¥30',
    severity: 'low',
    enterprise: '美团点评',
  },
];

const severityConfig = {
  high: { label: '高', className: 'bg-destructive/10 text-destructive border-destructive/20' },
  medium: { label: '中', className: 'bg-warning/10 text-warning border-warning/20' },
  low: { label: '低', className: 'bg-info/10 text-info border-info/20' },
};

export default function ComplianceMonitoring() {
  const [currentMonth] = useState('2026年2月');

  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">履约监控</h1>
              <p className="text-muted-foreground text-sm mt-1">
                监控房态与价格，预防履约风险
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">正常天数</span>
              </div>
              <div className="text-2xl font-bold mt-1">25</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                <span className="text-sm text-muted-foreground">预警天数</span>
              </div>
              <div className="text-2xl font-bold text-warning mt-1">3</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-destructive" />
                <span className="text-sm text-muted-foreground">风险天数</span>
              </div>
              <div className="text-2xl font-bold text-destructive mt-1">2</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">履约健康分</span>
              </div>
              <div className="text-2xl font-bold mt-1">92</div>
            </div>
          </div>

          <Tabs defaultValue="calendar" className="w-full">
            <TabsList>
              <TabsTrigger value="calendar">房态日历</TabsTrigger>
              <TabsTrigger value="alerts">预警列表 (5)</TabsTrigger>
            </TabsList>

            <TabsContent value="calendar" className="mt-4">
              <div className="section-card">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-4">
                  <Button variant="ghost" size="icon">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <h3 className="font-semibold">{currentMonth}</h3>
                  <Button variant="ghost" size="icon">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}
                  {/* Empty cells for first week offset */}
                  {[...Array(6)].map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square" />
                  ))}
                  {calendarDays.map((day) => (
                    <div
                      key={day.day}
                      className={cn(
                        'aspect-square p-2 rounded-lg border cursor-pointer transition-all hover:border-primary/50',
                        day.status === 'ok' && 'bg-success/5 border-success/20',
                        day.status === 'warning' && 'bg-warning/5 border-warning/20',
                        day.status === 'risk' && 'bg-destructive/5 border-destructive/20',
                        !day.available && 'opacity-50'
                      )}
                    >
                      <div className="text-sm font-medium">{day.day}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        ¥{day.agreementPrice}
                      </div>
                      {day.status !== 'ok' && (
                        <div className={cn(
                          'text-xs mt-0.5',
                          day.status === 'warning' ? 'text-warning' : 'text-destructive'
                        )}>
                          ¥{day.publicPrice}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/50 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-success/20 border border-success/30" />
                    <span className="text-muted-foreground">正常</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-warning/20 border border-warning/30" />
                    <span className="text-muted-foreground">价差警告</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-destructive/20 border border-destructive/30" />
                    <span className="text-muted-foreground">价格倒挂</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="mt-4">
              <div className="section-card p-0">
                <div className="divide-y divide-border">
                  {riskAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            'p-2 rounded-lg',
                            alert.severity === 'high' ? 'bg-destructive/10' : 
                            alert.severity === 'medium' ? 'bg-warning/10' : 'bg-info/10'
                          )}>
                            <AlertTriangle className={cn(
                              'w-4 h-4',
                              alert.severity === 'high' ? 'text-destructive' : 
                              alert.severity === 'medium' ? 'text-warning' : 'text-info'
                            )} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{alert.type}</span>
                              <Badge variant="outline" className={cn('text-xs', severityConfig[alert.severity].className)}>
                                {severityConfig[alert.severity].label}风险
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {alert.date}
                              </div>
                              <span>•</span>
                              <span>{alert.enterprise}</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm">
                          生成待办
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
