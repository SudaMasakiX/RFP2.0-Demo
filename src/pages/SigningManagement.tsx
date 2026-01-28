import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Filter,
  Plus,
  Map,
  List,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MapPlaceholder } from '@/components/shared/MapPlaceholder';

interface HotelEvaluation {
  id: string;
  hotelName: string;
  city: string;
  distance: string;
  lastYearPrice: number;
  currentPrice: number;
  priceChange: number;
  competitiveScore: number;
  complianceRisk: 'low' | 'medium' | 'high';
  status: 'pending' | 'locked' | 'eliminated' | 'negotiating';
}

const hotels: HotelEvaluation[] = [
  {
    id: '1',
    hotelName: '北京国贸大酒店',
    city: '北京',
    distance: '0.5km',
    lastYearPrice: 680,
    currentPrice: 720,
    priceChange: 5.9,
    competitiveScore: 92,
    complianceRisk: 'low',
    status: 'locked',
  },
  {
    id: '2',
    hotelName: '北京希尔顿酒店',
    city: '北京',
    distance: '1.2km',
    lastYearPrice: 750,
    currentPrice: 820,
    priceChange: 9.3,
    competitiveScore: 88,
    complianceRisk: 'medium',
    status: 'negotiating',
  },
  {
    id: '3',
    hotelName: '北京万豪酒店',
    city: '北京',
    distance: '2.1km',
    lastYearPrice: 620,
    currentPrice: 580,
    priceChange: -6.5,
    competitiveScore: 95,
    complianceRisk: 'low',
    status: 'pending',
  },
  {
    id: '4',
    hotelName: '上海浦东丽思卡尔顿',
    city: '上海',
    distance: '0.8km',
    lastYearPrice: 890,
    currentPrice: 950,
    priceChange: 6.7,
    competitiveScore: 78,
    complianceRisk: 'high',
    status: 'pending',
  },
  {
    id: '5',
    hotelName: '上海外滩华尔道夫',
    city: '上海',
    distance: '1.5km',
    lastYearPrice: 1200,
    currentPrice: 1150,
    priceChange: -4.2,
    competitiveScore: 91,
    complianceRisk: 'low',
    status: 'locked',
  },
  {
    id: '6',
    hotelName: '深圳福田香格里拉',
    city: '深圳',
    distance: '0.3km',
    lastYearPrice: 580,
    currentPrice: 650,
    priceChange: 12.1,
    competitiveScore: 72,
    complianceRisk: 'high',
    status: 'eliminated',
  },
];

const statusConfig = {
  pending: { label: '待评标', className: 'bg-warning/10 text-warning border-warning/20' },
  locked: { label: '已锁定', className: 'bg-success/10 text-success border-success/20' },
  eliminated: { label: '已淘汰', className: 'bg-muted text-muted-foreground border-muted' },
  negotiating: { label: '议价中', className: 'bg-info/10 text-info border-info/20' },
};

const riskConfig = {
  low: { label: '低', className: 'text-success' },
  medium: { label: '中', className: 'text-warning' },
  high: { label: '高', className: 'text-destructive' },
};

export default function SigningManagement() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">签约管理</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理签约项目、评标与酒店审核
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              发布新项目
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-5 gap-4">
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">待评标酒店</div>
              <div className="text-2xl font-bold mt-1">45</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">议价中</div>
              <div className="text-2xl font-bold mt-1">12</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">已锁定</div>
              <div className="text-2xl font-bold mt-1">28</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">涨幅超标</div>
              <div className="text-2xl font-bold text-warning mt-1">8</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">高风险酒店</div>
              <div className="text-2xl font-bold text-destructive mt-1">5</div>
            </div>
          </div>

          {/* Filters */}
          <div className="section-card">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4 flex-wrap flex-1">
                <div className="relative min-w-[240px] max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索酒店名称..."
                    className="pl-9"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="城市" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部城市</SelectItem>
                    <SelectItem value="beijing">北京</SelectItem>
                    <SelectItem value="shanghai">上海</SelectItem>
                    <SelectItem value="shenzhen">深圳</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="pending">待评标</SelectItem>
                    <SelectItem value="locked">已锁定</SelectItem>
                    <SelectItem value="negotiating">议价中</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="风险等级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部风险</SelectItem>
                    <SelectItem value="high">高风险</SelectItem>
                    <SelectItem value="medium">中风险</SelectItem>
                    <SelectItem value="low">低风险</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-1 border rounded-lg p-1">
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'map' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('map')}
                >
                  <Map className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <Tabs defaultValue="evaluation" className="w-full">
            <TabsList>
              <TabsTrigger value="evaluation">签约评标</TabsTrigger>
              <TabsTrigger value="projects">项目管理</TabsTrigger>
              <TabsTrigger value="submissions">酒店报送</TabsTrigger>
            </TabsList>

            <TabsContent value="evaluation" className="mt-4">
              {viewMode === 'list' ? (
                <div className="section-card p-0 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/30">
                        <TableHead className="w-[200px]">酒店名称</TableHead>
                        <TableHead>城市</TableHead>
                        <TableHead>距离</TableHead>
                        <TableHead>去年价格</TableHead>
                        <TableHead>今年报价</TableHead>
                        <TableHead>同比涨幅</TableHead>
                        <TableHead>竞争力评分</TableHead>
                        <TableHead>履约风险</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead className="text-right">操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hotels.map((hotel) => (
                        <TableRow key={hotel.id} className="group cursor-pointer hover:bg-muted/50">
                          <TableCell>
                            <div className="font-medium">{hotel.hotelName}</div>
                          </TableCell>
                          <TableCell>{hotel.city}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {hotel.distance}
                            </Badge>
                          </TableCell>
                          <TableCell>¥{hotel.lastYearPrice}</TableCell>
                          <TableCell className="font-medium">¥{hotel.currentPrice}</TableCell>
                          <TableCell>
                            <div className={cn(
                              'flex items-center gap-1',
                              hotel.priceChange > 0 ? 'text-destructive' : 'text-success'
                            )}>
                              {hotel.priceChange > 0 ? (
                                <TrendingUp className="w-3.5 h-3.5" />
                              ) : (
                                <TrendingDown className="w-3.5 h-3.5" />
                              )}
                              <span className="font-medium">
                                {hotel.priceChange > 0 ? '+' : ''}{hotel.priceChange}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={hotel.competitiveScore} className="h-2 w-16" />
                              <span className="text-sm font-medium">{hotel.competitiveScore}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={cn('font-medium', riskConfig[hotel.complianceRisk].className)}>
                              {riskConfig[hotel.complianceRisk].label}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className={cn(
                              'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
                              statusConfig[hotel.status].className
                            )}>
                              {statusConfig[hotel.status].label}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {hotel.status === 'pending' && (
                                <>
                                  <Button variant="ghost" size="sm">议价</Button>
                                  <Button variant="ghost" size="sm">锁定</Button>
                                  <Button variant="ghost" size="sm" className="text-destructive">淘汰</Button>
                                </>
                              )}
                              {hotel.status === 'negotiating' && (
                                <Button variant="ghost" size="sm">
                                  进入议价
                                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                                </Button>
                              )}
                              {hotel.status === 'locked' && (
                                <Button variant="ghost" size="sm">查看详情</Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-8">
                    <MapPlaceholder
                      title="酒店分布地图"
                      actions={[
                        { label: '框选批量添加', onClick: () => {} },
                      ]}
                    />
                  </div>
                  <div className="col-span-4">
                    <div className="section-card h-full">
                      <h3 className="section-title mb-4">已选酒店</h3>
                      <div className="space-y-3">
                        {hotels.slice(0, 4).map((hotel) => (
                          <div key={hotel.id} className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-sm">{hotel.hotelName}</span>
                              <span className={cn(
                                'text-xs',
                                hotel.priceChange > 0 ? 'text-destructive' : 'text-success'
                              )}>
                                {hotel.priceChange > 0 ? '+' : ''}{hotel.priceChange}%
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              <span>{hotel.city}</span>
                              <span>•</span>
                              <span>{hotel.distance}</span>
                              <span>•</span>
                              <span>¥{hotel.currentPrice}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="projects" className="mt-4">
              <div className="section-card">
                <div className="text-center py-12 text-muted-foreground">
                  <Building2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>项目管理功能开发中...</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="submissions" className="mt-4">
              <div className="section-card">
                <div className="text-center py-12 text-muted-foreground">
                  <Star className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>酒店报送审核功能开发中...</p>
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
