import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { LineChart, Line } from 'recharts';
import {
  BedDouble,
  XCircle,
  TrendingDown,
  Building2,
  AlertTriangle,
  FolderKanban,
  Hotel,
  CalendarDays,
} from 'lucide-react';

// --- 项目维度数据 ---
interface ProjectData {
  id: string;
  name: string;
  hotelCount: number;
  period: string;
  noRoomRate: number;
  noRoomStatus: 'success' | 'warning' | 'danger';
  rejectRate: number;
  rejectStatus: 'success' | 'warning' | 'danger';
  priceDevRate: number;
  priceDevStatus: 'success' | 'warning' | 'danger';
  noRoomTrend: { d: string; v: number }[];
  rejectTrend: { d: string; v: number }[];
  priceTrend: { d: string; v: number }[];
  hotels: HotelRow[];
}

interface HotelRow {
  id: string;
  name: string;
  city: string;
  noRoom: number;
  reject: number;
  priceDiff: number;
  grade: 'A' | 'B' | 'C' | 'D';
  alert: boolean;
}

const projectsData: ProjectData[] = [
  {
    id: 'p1',
    name: '2026年度协议酒店项目',
    hotelCount: 328,
    period: '2026.01 - 2026.12',
    noRoomRate: 0.8,
    noRoomStatus: 'success',
    rejectRate: 1.5,
    rejectStatus: 'success',
    priceDevRate: 2.3,
    priceDevStatus: 'warning',
    noRoomTrend: [
      { d: '1', v: 1.2 }, { d: '5', v: 1.0 }, { d: '10', v: 0.9 },
      { d: '15', v: 1.1 }, { d: '20', v: 0.7 }, { d: '25', v: 0.8 }, { d: '30', v: 0.8 },
    ],
    rejectTrend: [
      { d: '1', v: 2.1 }, { d: '5', v: 1.8 }, { d: '10', v: 1.6 },
      { d: '15', v: 1.9 }, { d: '20', v: 1.4 }, { d: '25', v: 1.5 }, { d: '30', v: 1.5 },
    ],
    priceTrend: [
      { d: '1', v: 1.8 }, { d: '5', v: 2.0 }, { d: '10', v: 2.5 },
      { d: '15', v: 2.1 }, { d: '20', v: 2.6 }, { d: '25', v: 2.4 }, { d: '30', v: 2.3 },
    ],
    hotels: [
      { id: '1', name: '北京国贸大酒店', city: '北京', noRoom: 0.3, reject: 0.5, priceDiff: 1.2, grade: 'A', alert: false },
      { id: '2', name: '上海外滩华尔道夫', city: '上海', noRoom: 0.5, reject: 0.8, priceDiff: 1.5, grade: 'A', alert: false },
      { id: '3', name: '广州天河希尔顿', city: '广州', noRoom: 2.8, reject: 4.2, priceDiff: 5.1, grade: 'D', alert: true },
      { id: '4', name: '深圳福田香格里拉', city: '深圳', noRoom: 0.6, reject: 1.0, priceDiff: 2.0, grade: 'B', alert: false },
      { id: '5', name: '成都锦江宾馆', city: '成都', noRoom: 1.2, reject: 1.8, priceDiff: 2.5, grade: 'B', alert: false },
      { id: '6', name: '杭州西湖国宾馆', city: '杭州', noRoom: 3.5, reject: 5.0, priceDiff: 6.8, grade: 'D', alert: true },
      { id: '7', name: '南京金陵饭店', city: '南京', noRoom: 0.9, reject: 1.2, priceDiff: 1.8, grade: 'A', alert: false },
    ],
  },
  {
    id: 'p2',
    name: '华东区域续签项目',
    hotelCount: 86,
    period: '2026.03 - 2026.12',
    noRoomRate: 1.2,
    noRoomStatus: 'success',
    rejectRate: 2.8,
    rejectStatus: 'warning',
    priceDevRate: 1.5,
    priceDevStatus: 'success',
    noRoomTrend: [
      { d: '1', v: 1.5 }, { d: '5', v: 1.3 }, { d: '10', v: 1.4 },
      { d: '15', v: 1.1 }, { d: '20', v: 1.3 }, { d: '25', v: 1.2 }, { d: '30', v: 1.2 },
    ],
    rejectTrend: [
      { d: '1', v: 3.2 }, { d: '5', v: 3.0 }, { d: '10', v: 2.8 },
      { d: '15', v: 3.1 }, { d: '20', v: 2.9 }, { d: '25', v: 2.7 }, { d: '30', v: 2.8 },
    ],
    priceTrend: [
      { d: '1', v: 1.8 }, { d: '5', v: 1.6 }, { d: '10', v: 1.7 },
      { d: '15', v: 1.4 }, { d: '20', v: 1.6 }, { d: '25', v: 1.5 }, { d: '30', v: 1.5 },
    ],
    hotels: [
      { id: '1', name: '上海浦东丽思卡尔顿', city: '上海', noRoom: 0.8, reject: 1.2, priceDiff: 1.0, grade: 'A', alert: false },
      { id: '2', name: '杭州柏悦酒店', city: '杭州', noRoom: 3.2, reject: 4.5, priceDiff: 3.8, grade: 'D', alert: true },
      { id: '3', name: '南京涵碧楼', city: '南京', noRoom: 1.0, reject: 1.5, priceDiff: 1.2, grade: 'B', alert: false },
      { id: '4', name: '苏州金鸡湖凯宾斯基', city: '苏州', noRoom: 0.5, reject: 0.8, priceDiff: 0.9, grade: 'A', alert: false },
      { id: '5', name: '无锡太湖华邑', city: '无锡', noRoom: 2.5, reject: 3.8, priceDiff: 4.2, grade: 'D', alert: true },
    ],
  },
  {
    id: 'p3',
    name: '新增城市拓展项目',
    hotelCount: 44,
    period: '2026.04 - 2026.12',
    noRoomRate: 0.5,
    noRoomStatus: 'success',
    rejectRate: 0.9,
    rejectStatus: 'success',
    priceDevRate: 1.1,
    priceDevStatus: 'success',
    noRoomTrend: [
      { d: '1', v: 0.8 }, { d: '5', v: 0.7 }, { d: '10', v: 0.6 },
      { d: '15', v: 0.5 }, { d: '20', v: 0.6 }, { d: '25', v: 0.5 }, { d: '30', v: 0.5 },
    ],
    rejectTrend: [
      { d: '1', v: 1.2 }, { d: '5', v: 1.0 }, { d: '10', v: 0.9 },
      { d: '15', v: 1.1 }, { d: '20', v: 1.0 }, { d: '25', v: 0.9 }, { d: '30', v: 0.9 },
    ],
    priceTrend: [
      { d: '1', v: 1.5 }, { d: '5', v: 1.3 }, { d: '10', v: 1.2 },
      { d: '15', v: 1.1 }, { d: '20', v: 1.2 }, { d: '25', v: 1.1 }, { d: '30', v: 1.1 },
    ],
    hotels: [
      { id: '1', name: '长沙万达文华', city: '长沙', noRoom: 0.4, reject: 0.6, priceDiff: 0.8, grade: 'A', alert: false },
      { id: '2', name: '昆明洲际酒店', city: '昆明', noRoom: 0.6, reject: 1.0, priceDiff: 1.2, grade: 'A', alert: false },
      { id: '3', name: '贵阳凯悦酒店', city: '贵阳', noRoom: 0.5, reject: 0.9, priceDiff: 1.5, grade: 'B', alert: false },
    ],
  },
];

// --- 指标卡片组件 ---
interface MetricCardProps {
  title: string;
  value: number;
  status: 'success' | 'warning' | 'danger';
  threshold: string;
  icon: React.ReactNode;
  trend: { d: string; v: number }[];
  color: string;
}

const statusConfig = {
  success: { label: '达标', className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  warning: { label: '预警', className: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  danger: { label: '超标', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
};

function MetricCard({ title, value, status, threshold, icon, trend, color }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">{icon}</div>
            <span className="text-sm font-medium text-muted-foreground">{title}</span>
          </div>
          <Badge className={statusConfig[status].className}>{statusConfig[status].label}</Badge>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold">{value}%</p>
            <p className="text-xs text-muted-foreground mt-1">阈值: {threshold}</p>
          </div>
          <div className="w-28 h-12">
            <ChartContainer config={{ v: { label: title, color } }} className="w-full h-full !aspect-auto">
              <LineChart data={trend} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
                <ChartTooltip content={<ChartTooltipContent hideLabel formatter={(val) => `${val}%`} />} />
              </LineChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// --- 评级颜色 ---
const gradeColors: Record<string, string> = {
  A: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  B: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  C: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  D: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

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

          {/* 项目切换 Tabs — 突出项目维度 */}
          <Card className="border-primary/20 bg-primary/[0.02]">
            <CardContent className="py-4">
              <div className="flex items-center gap-3 mb-3">
                <FolderKanban className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">选择监控项目</span>
              </div>
              <Tabs value={activeProjectId} onValueChange={setActiveProjectId}>
                <TabsList className="h-auto flex-wrap gap-1 bg-transparent p-0">
                  {projectsData.map((p) => (
                    <TabsTrigger
                      key={p.id}
                      value={p.id}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-md border data-[state=active]:border-primary border-border"
                    >
                      {p.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              {/* 项目概要信息 */}
              <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Hotel className="w-3.5 h-3.5" />
                  协议酒店 {project.hotelCount} 家
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {project.period}
                </span>
                {alertCount > 0 && (
                  <span className="flex items-center gap-1.5 text-destructive font-medium">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {alertCount} 家酒店触发告警
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* 指标卡片 */}
          <div className="grid grid-cols-3 gap-4">
            <MetricCard
              title="到店无房率"
              value={project.noRoomRate}
              status={project.noRoomStatus}
              threshold="≤ 2%"
              icon={<BedDouble className="w-4 h-4" />}
              trend={project.noRoomTrend}
              color={project.noRoomStatus === 'success' ? 'hsl(142, 71%, 45%)' : project.noRoomStatus === 'warning' ? 'hsl(45, 93%, 47%)' : 'hsl(0, 84%, 60%)'}
            />
            <MetricCard
              title="拒单率"
              value={project.rejectRate}
              status={project.rejectStatus}
              threshold="≤ 3%"
              icon={<XCircle className="w-4 h-4" />}
              trend={project.rejectTrend}
              color={project.rejectStatus === 'success' ? 'hsl(142, 71%, 45%)' : project.rejectStatus === 'warning' ? 'hsl(45, 93%, 47%)' : 'hsl(0, 84%, 60%)'}
            />
            <MetricCard
              title="价格偏差率"
              value={project.priceDevRate}
              status={project.priceDevStatus}
              threshold="≤ 2%"
              icon={<TrendingDown className="w-4 h-4" />}
              trend={project.priceTrend}
              color={project.priceDevStatus === 'success' ? 'hsl(142, 71%, 45%)' : project.priceDevStatus === 'warning' ? 'hsl(45, 93%, 47%)' : 'hsl(0, 84%, 60%)'}
            />
          </div>

          {/* 酒店列表 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">酒店履约明细</CardTitle>
                <Button variant="outline" size="sm">导出报告</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>酒店名称</TableHead>
                    <TableHead>城市</TableHead>
                    <TableHead className="text-right">到店无房率</TableHead>
                    <TableHead className="text-right">拒单率</TableHead>
                    <TableHead className="text-right">价格偏差率</TableHead>
                    <TableHead className="text-center">综合评级</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {project.hotels.map((hotel) => (
                    <TableRow
                      key={hotel.id}
                      className={hotel.alert ? 'bg-red-50 dark:bg-red-950/20 hover:bg-red-100/80 dark:hover:bg-red-950/30' : ''}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{hotel.name}</span>
                          {hotel.alert && <AlertTriangle className="w-3.5 h-3.5 text-destructive" />}
                        </div>
                      </TableCell>
                      <TableCell>{hotel.city}</TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.noRoom > 2 ? 'text-destructive font-medium' : ''}>{hotel.noRoom}%</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.reject > 3 ? 'text-destructive font-medium' : ''}>{hotel.reject}%</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.priceDiff > 2 ? 'text-yellow-600 dark:text-yellow-400 font-medium' : ''}>{hotel.priceDiff}%</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={gradeColors[hotel.grade]}>{hotel.grade}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">详情</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}