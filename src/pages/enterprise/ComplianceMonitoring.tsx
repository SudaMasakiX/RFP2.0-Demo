import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import {
  BedDouble,
  XCircle,
  TrendingDown,
  Building2,
  AlertTriangle,
} from 'lucide-react';

// 迷你趋势数据（近30天）
const noRoomTrend = [
  { d: '1', v: 1.2 }, { d: '5', v: 1.0 }, { d: '10', v: 0.9 },
  { d: '15', v: 1.1 }, { d: '20', v: 0.7 }, { d: '25', v: 0.8 }, { d: '30', v: 0.8 },
];
const rejectTrend = [
  { d: '1', v: 2.1 }, { d: '5', v: 1.8 }, { d: '10', v: 1.6 },
  { d: '15', v: 1.9 }, { d: '20', v: 1.4 }, { d: '25', v: 1.5 }, { d: '30', v: 1.5 },
];
const priceTrend = [
  { d: '1', v: 1.8 }, { d: '5', v: 2.0 }, { d: '10', v: 2.5 },
  { d: '15', v: 2.1 }, { d: '20', v: 2.6 }, { d: '25', v: 2.4 }, { d: '30', v: 2.3 },
];

interface MetricCardProps {
  title: string;
  value: string;
  status: 'success' | 'warning' | 'danger';
  statusLabel: string;
  threshold: string;
  icon: React.ReactNode;
  trend: { d: string; v: number }[];
  color: string;
}

function MetricCard({ title, value, status, statusLabel, threshold, icon, trend, color }: MetricCardProps) {
  const statusColors = {
    success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <Card>
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              {icon}
            </div>
            <span className="text-sm font-medium text-muted-foreground">{title}</span>
          </div>
          <Badge className={statusColors[status]}>{statusLabel}</Badge>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold">{value}</p>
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

// 酒店列表数据
const hotelList = [
  { id: '1', name: '北京国贸大酒店', city: '北京', noRoom: 0.3, reject: 0.5, priceDiff: 1.2, grade: 'A' as const, alert: false },
  { id: '2', name: '上海外滩华尔道夫', city: '上海', noRoom: 0.5, reject: 0.8, priceDiff: 1.5, grade: 'A' as const, alert: false },
  { id: '3', name: '广州天河希尔顿', city: '广州', noRoom: 2.8, reject: 4.2, priceDiff: 5.1, grade: 'D' as const, alert: true },
  { id: '4', name: '深圳福田香格里拉', city: '深圳', noRoom: 0.6, reject: 1.0, priceDiff: 2.0, grade: 'B' as const, alert: false },
  { id: '5', name: '成都锦江宾馆', city: '成都', noRoom: 1.2, reject: 1.8, priceDiff: 2.5, grade: 'B' as const, alert: false },
  { id: '6', name: '杭州西湖国宾馆', city: '杭州', noRoom: 3.5, reject: 5.0, priceDiff: 6.8, grade: 'D' as const, alert: true },
  { id: '7', name: '南京金陵饭店', city: '南京', noRoom: 0.9, reject: 1.2, priceDiff: 1.8, grade: 'A' as const, alert: false },
  { id: '8', name: '武汉光谷万豪', city: '武汉', noRoom: 1.5, reject: 2.0, priceDiff: 3.2, grade: 'C' as const, alert: false },
  { id: '9', name: '西安曲江威斯汀', city: '西安', noRoom: 2.1, reject: 3.8, priceDiff: 4.5, grade: 'D' as const, alert: true },
  { id: '10', name: '重庆解放碑洲际', city: '重庆', noRoom: 0.4, reject: 0.7, priceDiff: 1.0, grade: 'A' as const, alert: false },
];

const gradeColors: Record<string, string> = {
  A: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  B: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  C: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  D: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const projects = [
  { id: 'all', name: '全部项目' },
  { id: 'p1', name: '2026年度协议酒店项目' },
  { id: 'p2', name: '华东区域续签项目' },
  { id: 'p3', name: '新增城市拓展项目' },
];

export default function EnterpriseComplianceMonitoring() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">履约监控</h1>
              <p className="text-muted-foreground">协议酒店履约健康度与风险预警</p>
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-56">
                <SelectValue placeholder="选择项目" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 指标卡片 */}
          <div className="grid grid-cols-3 gap-4">
            <MetricCard
              title="到店无房率"
              value="0.8%"
              status="success"
              statusLabel="达标"
              threshold="≤ 2%"
              icon={<BedDouble className="w-4 h-4" />}
              trend={noRoomTrend}
              color="hsl(142, 71%, 45%)"
            />
            <MetricCard
              title="拒单率"
              value="1.5%"
              status="success"
              statusLabel="达标"
              threshold="≤ 3%"
              icon={<XCircle className="w-4 h-4" />}
              trend={rejectTrend}
              color="hsl(142, 71%, 45%)"
            />
            <MetricCard
              title="价格偏差率"
              value="2.3%"
              status="warning"
              statusLabel="预警"
              threshold="≤ 2%"
              icon={<TrendingDown className="w-4 h-4" />}
              trend={priceTrend}
              color="hsl(45, 93%, 47%)"
            />
          </div>

          {/* 酒店列表 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">酒店履约明细</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span>{hotelList.filter(h => h.alert).length} 家酒店触发告警</span>
                </div>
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
                  {hotelList.map((hotel) => (
                    <TableRow
                      key={hotel.id}
                      className={hotel.alert ? 'bg-red-50 dark:bg-red-950/20 hover:bg-red-100/80 dark:hover:bg-red-950/30' : ''}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{hotel.name}</span>
                          {hotel.alert && (
                            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{hotel.city}</TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.noRoom > 2 ? 'text-destructive font-medium' : ''}>
                          {hotel.noRoom}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.reject > 3 ? 'text-destructive font-medium' : ''}>
                          {hotel.reject}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={hotel.priceDiff > 2 ? 'text-yellow-600 dark:text-yellow-400 font-medium' : ''}>
                          {hotel.priceDiff}%
                        </span>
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
