import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  ChartContainer, ChartTooltip, ChartTooltipContent,
} from '@/components/ui/chart';
import { AreaChart, Area } from 'recharts';
import {
  BedDouble, XCircle, TrendingDown, Building2, AlertTriangle,
  FolderKanban, Hotel, CalendarDays, Clock, Shield, Percent,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ========== Types ==========
type MetricStatus = 'success' | 'warning' | 'danger';

interface KpiDef {
  key: string;
  title: string;
  threshold: string;
  icon: React.ReactNode;
}

interface HotelRow {
  id: string;
  name: string;
  city: string;
  lra: number;
  noRoom: number;
  reject: number;
  timeout: number;
  priceDev: number;
  saving: number;
  satisfaction: number;
  score: number;
  alert: boolean;
  alertLabel?: string;
}

interface ProjectData {
  id: string;
  name: string;
  hotelCount: number;
  period: string;
  kpis: {
    lra: { value: number; status: MetricStatus };
    noRoom: { value: number; status: MetricStatus };
    reject: { value: number; status: MetricStatus };
    timeout: { value: number; status: MetricStatus };
    priceDev: { value: number; status: MetricStatus };
    saving: { value: number; status: MetricStatus };
  };
  trends: Record<string, { d: string; v: number }[]>;
  hotels: HotelRow[];
}

// ========== KPI definitions ==========
const kpiDefs: KpiDef[] = [
  { key: 'lra', title: 'LRA遵守率', threshold: '≥ 92%', icon: <Shield className="w-4 h-4" /> },
  { key: 'noRoom', title: '到店无房率', threshold: '≤ 2%', icon: <BedDouble className="w-4 h-4" /> },
  { key: 'reject', title: '拒单率', threshold: '≤ 3%', icon: <XCircle className="w-4 h-4" /> },
  { key: 'timeout', title: '确认超时率', threshold: '≤ 2%', icon: <Clock className="w-4 h-4" /> },
  { key: 'priceDev', title: '价格偏差率', threshold: '≤ 2%', icon: <TrendingDown className="w-4 h-4" /> },
  { key: 'saving', title: '协议价节省率', threshold: '≥ 15%', icon: <Percent className="w-4 h-4" /> },
];

// ========== Helpers ==========
const mkTrend = (base: number, variance: number) =>
  Array.from({ length: 7 }, (_, i) => ({
    d: String((i + 1) * 4),
    v: +(base + (Math.random() - 0.5) * variance).toFixed(1),
  }));

const statusColor: Record<MetricStatus, string> = {
  success: 'hsl(152,44%,56%)',
  warning: 'hsl(38,60%,55%)',
  danger: 'hsl(0,55%,58%)',
};
const statusBar: Record<MetricStatus, string> = {
  success: 'bg-emerald-400/70',
  warning: 'bg-amber-400/70',
  danger: 'bg-rose-400/70',
};
const statusBadge: Record<MetricStatus, { label: string; cls: string }> = {
  success: { label: '达标', cls: 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30' },
  warning: { label: '预警', cls: 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30' },
  danger: { label: '超标', cls: 'bg-rose-50 text-rose-600 border border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30' },
};

function scoreColor(s: number) {
  if (s >= 85) return 'bg-green-500';
  if (s >= 70) return 'bg-blue-500';
  if (s >= 60) return 'bg-orange-500';
  return 'bg-red-500';
}

function valueColor(v: number, goodHigh: boolean, warnThreshold: number, alertThreshold: number) {
  if (goodHigh) {
    if (v >= warnThreshold) return 'text-muted-foreground';
    if (v >= alertThreshold) return 'text-amber-500/80 font-medium';
    return 'text-rose-500/80 font-medium';
  }
  if (v <= warnThreshold) return 'text-muted-foreground';
  if (v <= alertThreshold) return 'text-amber-500/80 font-medium';
  return 'text-rose-500/80 font-medium';
}

// ========== Mock data ==========
const projectsData: ProjectData[] = [
  {
    id: 'p1', name: '2026年度协议酒店项目', hotelCount: 328, period: '2026.01 - 2026.12',
    kpis: {
      lra: { value: 93.6, status: 'success' },
      noRoom: { value: 0.8, status: 'success' },
      reject: { value: 1.5, status: 'success' },
      timeout: { value: 3.2, status: 'warning' },
      priceDev: { value: 2.3, status: 'warning' },
      saving: { value: 18.5, status: 'success' },
    },
    trends: {
      lra: mkTrend(93.5, 2), noRoom: mkTrend(0.8, 0.6), reject: mkTrend(1.5, 0.8),
      timeout: mkTrend(3.2, 1), priceDev: mkTrend(2.3, 0.8), saving: mkTrend(18.5, 2),
    },
    hotels: [
      { id: '1', name: '北京国贸大酒店', city: '北京', lra: 96.2, noRoom: 0.3, reject: 0.5, timeout: 1.2, priceDev: 1.0, saving: 21.3, satisfaction: 4.6, score: 92, alert: false },
      { id: '2', name: '上海外滩华尔道夫', city: '上海', lra: 95.1, noRoom: 0.5, reject: 0.8, timeout: 1.5, priceDev: 1.3, saving: 19.8, satisfaction: 4.5, score: 89, alert: false },
      { id: '3', name: '广州天河希尔顿', city: '广州', lra: 82.5, noRoom: 3.8, reject: 5.2, timeout: 6.1, priceDev: 5.5, saving: 12.1, satisfaction: 3.2, score: 42, alert: true, alertLabel: 'LRA违约·高拒单' },
      { id: '4', name: '深圳福田香格里拉', city: '深圳', lra: 94.8, noRoom: 0.6, reject: 1.0, timeout: 1.8, priceDev: 1.8, saving: 17.5, satisfaction: 4.3, score: 85, alert: false },
      { id: '5', name: '成都锦江宾馆', city: '成都', lra: 93.2, noRoom: 1.2, reject: 1.8, timeout: 2.5, priceDev: 2.1, saving: 16.2, satisfaction: 4.1, score: 78, alert: false },
      { id: '6', name: '杭州西湖国宾馆', city: '杭州', lra: 78.3, noRoom: 4.5, reject: 6.0, timeout: 7.8, priceDev: 7.2, saving: 9.8, satisfaction: 2.8, score: 35, alert: true, alertLabel: '到店无房·超时严重' },
      { id: '7', name: '南京金陵饭店', city: '南京', lra: 95.5, noRoom: 0.9, reject: 1.2, timeout: 1.6, priceDev: 1.5, saving: 20.1, satisfaction: 4.4, score: 88, alert: false },
      { id: '8', name: '武汉光谷万豪', city: '武汉', lra: 92.8, noRoom: 1.5, reject: 2.0, timeout: 2.8, priceDev: 2.5, saving: 15.8, satisfaction: 4.0, score: 75, alert: false },
      { id: '9', name: '重庆解放碑威斯汀', city: '重庆', lra: 85.2, noRoom: 2.8, reject: 3.5, timeout: 4.2, priceDev: 4.8, saving: 11.5, satisfaction: 3.5, score: 52, alert: true, alertLabel: '价格严重偏差' },
      { id: '10', name: '天津瑞吉酒店', city: '天津', lra: 94.0, noRoom: 0.7, reject: 1.1, timeout: 1.9, priceDev: 1.6, saving: 18.2, satisfaction: 4.2, score: 83, alert: false },
    ],
  },
  {
    id: 'p2', name: '华东区域续签项目', hotelCount: 86, period: '2026.03 - 2026.12',
    kpis: {
      lra: { value: 91.2, status: 'warning' },
      noRoom: { value: 1.2, status: 'success' },
      reject: { value: 2.8, status: 'success' },
      timeout: { value: 1.8, status: 'success' },
      priceDev: { value: 1.5, status: 'success' },
      saving: { value: 16.2, status: 'success' },
    },
    trends: {
      lra: mkTrend(91.2, 2), noRoom: mkTrend(1.2, 0.5), reject: mkTrend(2.8, 1),
      timeout: mkTrend(1.8, 0.6), priceDev: mkTrend(1.5, 0.5), saving: mkTrend(16.2, 1.5),
    },
    hotels: [
      { id: '1', name: '上海浦东丽思卡尔顿', city: '上海', lra: 95.0, noRoom: 0.8, reject: 1.2, timeout: 1.0, priceDev: 1.0, saving: 19.5, satisfaction: 4.5, score: 90, alert: false },
      { id: '2', name: '杭州柏悦酒店', city: '杭州', lra: 80.5, noRoom: 3.2, reject: 4.5, timeout: 5.5, priceDev: 3.8, saving: 10.2, satisfaction: 3.0, score: 38, alert: true, alertLabel: 'LRA违约·高拒单' },
      { id: '3', name: '南京涵碧楼', city: '南京', lra: 93.8, noRoom: 1.0, reject: 1.5, timeout: 1.5, priceDev: 1.2, saving: 17.8, satisfaction: 4.2, score: 82, alert: false },
      { id: '4', name: '苏州金鸡湖凯宾斯基', city: '苏州', lra: 96.0, noRoom: 0.5, reject: 0.8, timeout: 0.9, priceDev: 0.9, saving: 20.5, satisfaction: 4.6, score: 93, alert: false },
      { id: '5', name: '无锡太湖华邑', city: '无锡', lra: 83.2, noRoom: 2.5, reject: 3.8, timeout: 4.2, priceDev: 4.2, saving: 11.0, satisfaction: 3.3, score: 45, alert: true, alertLabel: '到店无房·超时严重' },
    ],
  },
];

// ========== MetricCard component ==========
function MetricCard({ kpi, value, status, trend }: {
  kpi: KpiDef; value: number; status: MetricStatus; trend: { d: string; v: number }[];
}) {
  const color = statusColor[status];
  return (
    <Card className="relative overflow-hidden">
      {/* left color bar */}
      <div className={cn('absolute left-0 top-0 bottom-0 w-1 rounded-l-lg', statusBar[status])} />
      <CardContent className="pt-4 pb-3 pl-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center">{kpi.icon}</div>
            <span className="text-xs font-medium text-muted-foreground">{kpi.title}</span>
          </div>
          <Badge className={cn('text-[10px] px-1.5 py-0', statusBadge[status].cls)}>
            {statusBadge[status].label}
          </Badge>
        </div>
        <p className="text-2xl font-bold">{value}%</p>
        <p className="text-[10px] text-muted-foreground">阈值: {kpi.threshold}</p>
        {/* sparkline with area fill */}
        <div className="w-full h-10 mt-1">
          <ChartContainer config={{ v: { label: kpi.title, color } }} className="w-full h-full !aspect-auto">
            <AreaChart data={trend} margin={{ top: 2, right: 2, bottom: 0, left: 2 }}>
              <defs>
                <linearGradient id={`fill-${kpi.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} fill={`url(#fill-${kpi.key})`} dot={false} />
              <ChartTooltip content={<ChartTooltipContent hideLabel formatter={(val) => `${val}%`} />} />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

// ========== Page ==========
export default function EnterpriseComplianceMonitoring() {
  const [activeProjectId, setActiveProjectId] = useState(projectsData[0].id);
  const project = projectsData.find((p) => p.id === activeProjectId)!;
  const alertCount = project.hotels.filter((h) => h.alert).length;

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">履约监控</h1>
            <p className="text-muted-foreground">协议酒店履约健康度与风险预警</p>
          </div>

          {/* Project selector */}
          <Card className="border-primary/20 bg-primary/[0.02]">
            <CardContent className="py-4">
              <div className="flex items-center gap-3 mb-3">
                <FolderKanban className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">选择监控项目</span>
              </div>
              <Tabs value={activeProjectId} onValueChange={setActiveProjectId}>
                <TabsList className="h-auto flex-wrap gap-1 bg-transparent p-0">
                  {projectsData.map((p) => (
                    <TabsTrigger key={p.id} value={p.id}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-md border data-[state=active]:border-primary border-border">
                      {p.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Hotel className="w-3.5 h-3.5" />协议酒店 {project.hotelCount} 家</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5" />{project.period}</span>
                {alertCount > 0 && (
                  <span className="flex items-center gap-1.5 text-destructive font-medium">
                    <AlertTriangle className="w-3.5 h-3.5" />{alertCount} 家酒店触发告警
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* 6 KPI cards */}
          <div className="grid grid-cols-6 gap-3">
            {kpiDefs.map((kpi) => {
              const data = project.kpis[kpi.key as keyof typeof project.kpis];
              return (
                <MetricCard key={kpi.key} kpi={kpi} value={data.value} status={data.status}
                  trend={project.trends[kpi.key]} />
              );
            })}
          </div>

          {/* Hotel table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">酒店履约明细</CardTitle>
                <Button variant="outline" size="sm">导出报告</Button>
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-2">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">酒店名称</TableHead>
                    <TableHead>城市</TableHead>
                    <TableHead className="text-right">LRA遵守率</TableHead>
                    <TableHead className="text-right">到店无房率</TableHead>
                    <TableHead className="text-right">拒单率</TableHead>
                    <TableHead className="text-right">确认超时率</TableHead>
                    <TableHead className="text-right">价格偏差率</TableHead>
                    <TableHead className="text-right">节省率</TableHead>
                    <TableHead className="text-right">满意度</TableHead>
                    <TableHead className="text-center w-[140px]">综合评分</TableHead>
                    <TableHead className="text-center">状态</TableHead>
                    <TableHead className="text-right pr-6">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {project.hotels.map((h) => (
                    <TableRow key={h.id}
                      className={cn(h.alert && 'bg-rose-50/50 dark:bg-rose-950/10 hover:bg-rose-50/80 dark:hover:bg-rose-950/20')}>
                      <TableCell className="pl-2">
                        <div className="flex items-center gap-0">
                          <div className={cn('w-1 h-10 rounded-sm mr-3 shrink-0', h.alert ? 'bg-rose-400/60' : 'bg-transparent')} />
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="font-medium text-sm">{h.name}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{h.city}</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.lra, true, 92, 85))}>{h.lra}%</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.noRoom, false, 2, 3))}>{h.noRoom}%</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.reject, false, 3, 5))}>{h.reject}%</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.timeout, false, 2, 4))}>{h.timeout}%</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.priceDev, false, 2, 4))}>{h.priceDev}%</TableCell>
                      <TableCell className={cn('text-right text-sm', valueColor(h.saving, true, 15, 12))}>{h.saving}%</TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">{h.satisfaction}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 justify-center">
                          <span className={cn('text-sm font-semibold',
                            h.score >= 85 ? 'text-emerald-600/80' : h.score >= 70 ? 'text-blue-500/80' : h.score >= 60 ? 'text-amber-500/80' : 'text-rose-500/80'
                          )}>
                            {h.score}
                          </span>
                          <div className="w-14 h-1.5 rounded-full bg-muted/80 overflow-hidden">
                            <div className="h-full rounded-full transition-all"
                              style={{
                                width: `${h.score}%`,
                                backgroundColor: h.score >= 85 ? 'hsl(152,44%,56%)' : h.score >= 70 ? 'hsl(217,60%,60%)' : h.score >= 60 ? 'hsl(38,60%,55%)' : 'hsl(0,55%,58%)',
                              }} />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {h.alert ? (
                          <Badge className="bg-rose-50 text-rose-500 border border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 text-[10px] px-1.5 font-normal">{h.alertLabel}</Badge>
                        ) : (
                          <Badge className="bg-emerald-50 text-emerald-500 border border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 text-[10px] px-1.5 font-normal">正常</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="outline" size="sm" className="h-7 px-3 text-xs text-muted-foreground hover:text-foreground">查看详情</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Scoring formula */}
          <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-4 py-3 border border-border/50">
            <span className="font-medium text-foreground/70">综合评分权重：</span>
            LRA遵守率×20% + 到店无房率×20% + 拒单率×15% + 确认超时率×10% + 价格偏差率×15% + 协议价节省率×10% + 员工满意度×10%
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
