import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KPICard } from '@/components/shared/KPICard';
import { TodoCard } from '@/components/shared/TodoCard';
import { ProjectBatchCard } from '@/components/shared/ProjectBatchCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ViewModeToggle, type ViewMode } from '@/components/shared/ViewModeToggle';
import { HotelMapView, type MapHotel } from '@/components/shared/HotelMapView';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ChevronRight, TrendingUp, Building2, AlertCircle, Calendar } from 'lucide-react';

const kpis = [
  { label: '年度节省金额', value: '¥2.4M', icon: 'success', change: 18, variant: 'success' as const },
  { label: 'POI覆盖率', value: '76%', icon: 'coverage', change: 5, variant: 'default' as const },
  { label: '履约健康', value: '92分', icon: 'agreements', variant: 'default' as const },
  { label: '年度消费', value: '¥8.6M', icon: 'projects', change: 12, variant: 'default' as const },
  { label: '即将到期协议', value: '15', icon: 'overdue', variant: 'warning' as const },
];

const assetHotels: { name: string; city: string; district: string; starRating: number; roomCount: number; status: string; healthScore: number; risk?: string; latitude: number; longitude: number; lastYearNights?: number }[] = [
  { name: '北京国贸大酒店', city: '北京', district: '朝阳区', starRating: 5, roomCount: 320, status: 'active', healthScore: 95, latitude: 39.9087, longitude: 116.4605, lastYearNights: 1200 },
  { name: '上海浦东丽思卡尔顿', city: '上海', district: '浦东新区', starRating: 5, roomCount: 285, status: 'active', healthScore: 78, risk: '价格不一致', latitude: 31.2361, longitude: 121.5070, lastYearNights: 890 },
  { name: '深圳福田希尔顿', city: '深圳', district: '福田区', starRating: 5, roomCount: 250, status: 'expiring', healthScore: 80, risk: 'LRA达成率低', latitude: 22.5350, longitude: 114.0555, lastYearNights: 650 },
  { name: '广州天河万怡酒店', city: '广州', district: '天河区', starRating: 4, roomCount: 180, status: 'active', healthScore: 92, latitude: 23.1291, longitude: 113.2644, lastYearNights: 450 },
  { name: '成都太古里博舍', city: '成都', district: '锦江区', starRating: 5, roomCount: 100, status: 'active', healthScore: 88, latitude: 30.6500, longitude: 104.0800, lastYearNights: 320 },
];

const assetMapHotels: MapHotel[] = assetHotels.map((h, i) => ({
  id: `asset-${i}`,
  hotelName: h.name,
  city: h.city,
  district: h.district,
  starRating: h.starRating,
  roomCount: h.roomCount,
  latitude: h.latitude,
  longitude: h.longitude,
  status: h.status === 'expiring' ? 'risk' : 'passed',
  riskTags: h.risk ? [h.risk] : undefined,
  lastYearNights: h.lastYearNights,
}));

const assetStats = {
  total: 156,
  active: 141,
  expiring: 12,
  expired: 3,
};

const projects = [
  { name: '2026年度新签项目', type: 'new' as const, currentStep: 2, totalSteps: 5, status: 'on-track' as const, owner: '采购部张总', dueDate: '2026-03-31' },
  { name: '2026续签项目', type: 'renewal' as const, currentStep: 3, totalSteps: 5, status: 'at-risk' as const, blockedReason: '5家待议价', owner: '采购部李经理', dueDate: '2026-02-28' },
];

const pendingApprovals = [
  { type: 'renewal', title: '续签特批申请', hotel: '北京国贸大酒店', reason: '涨幅15%', deadline: '今天' },
  { type: 'price', title: '涨幅超标审批', hotel: '上海外滩W酒店', reason: '涨幅22%', deadline: '明天' },
  { type: 'gap', title: 'Gap期延期确认', hotel: '广州天河丽思卡尔顿', reason: '延期30天', deadline: '3天后' },
];

export function EnterpriseDashboard() {
  const navigate = useNavigate();
  const [assetViewMode, setAssetViewMode] = useState<ViewMode>('list');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Row */}
      <div className="grid grid-cols-5 gap-4">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Row 2: Assets + Project Progress */}
      <div className="grid grid-cols-12 gap-6">
        {/* Agreement Assets */}
        <div className="col-span-6">
          <div className="section-card h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                协议酒店资产
              </h3>
              <div className="flex items-center gap-2">
                <ViewModeToggle mode={assetViewMode} onModeChange={setAssetViewMode} />
                <Button variant="ghost" size="sm" onClick={() => navigate('/enterprise/agreement-hotels')}>
                  查看全部
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              <div className="p-3 rounded-lg bg-muted/50 text-center">
                <div className="text-2xl font-bold">{assetStats.total}</div>
                <div className="text-xs text-muted-foreground">总数</div>
              </div>
              <div className="p-3 rounded-lg bg-success/5 text-center">
                <div className="text-2xl font-bold text-success">{assetStats.active}</div>
                <div className="text-xs text-muted-foreground">生效中</div>
              </div>
              <div className="p-3 rounded-lg bg-warning/5 text-center">
                <div className="text-2xl font-bold text-warning">{assetStats.expiring}</div>
                <div className="text-xs text-muted-foreground">即将到期</div>
              </div>
              <div className="p-3 rounded-lg bg-destructive/5 text-center">
                <div className="text-2xl font-bold text-destructive">{assetStats.expired}</div>
                <div className="text-xs text-muted-foreground">已过期</div>
              </div>
            </div>

            {/* List or Map View */}
            {assetViewMode === 'list' ? (
              <div>
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-warning" />
                  风险酒店 Top3
                </h4>
                <div className="space-y-2">
                  {assetHotels.filter(h => h.risk).map((hotel, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg border border-border">
                      <div>
                        <span className="text-sm font-medium">{hotel.name}</span>
                        <span className="text-xs text-muted-foreground ml-2">{hotel.risk}</span>
                      </div>
                      <span className={`text-sm font-medium ${
                        hotel.healthScore >= 80 ? 'text-warning' : 'text-destructive'
                      }`}>{hotel.healthScore}分</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <HotelMapView
                hotels={assetMapHotels}
                showList={false}
                onSelectHotel={() => {}}
                className="h-[220px] rounded-lg overflow-hidden"
              />
            )}
          </div>
        </div>

        {/* Project Progress */}
        <div className="col-span-6">
          <div className="section-card h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">今年项目&批次进度</h3>
            </div>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="all">全部</TabsTrigger>
                <TabsTrigger value="new">新签</TabsTrigger>
                <TabsTrigger value="renewal">续签</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="space-y-3">
                {projects.map((project, index) => (
                  <ProjectBatchCard key={index} {...project} actionLabel="进入审批" />
                ))}
              </TabsContent>
              <TabsContent value="new" className="space-y-3">
                {projects.filter(p => p.type === 'new').map((project, index) => (
                  <ProjectBatchCard key={index} {...project} actionLabel="进入审批" />
                ))}
              </TabsContent>
              <TabsContent value="renewal" className="space-y-3">
                {projects.filter(p => p.type === 'renewal').map((project, index) => (
                  <ProjectBatchCard key={index} {...project} actionLabel="进入审批" />
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Row 3: Savings Trend + Pending Approvals */}
      <div className="grid grid-cols-12 gap-6">
        {/* Savings Trend */}
        <div className="col-span-8">
          <div className="section-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-success" />
                节省与消费趋势
              </h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">节省</Button>
                <Button variant="ghost" size="sm">消费</Button>
              </div>
            </div>

            {/* Chart placeholder */}
            <div className="h-[200px] bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">趋势图表区域</p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-lg font-semibold">¥680K</div>
                <div className="text-xs text-muted-foreground">本月节省</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">18%</div>
                <div className="text-xs text-muted-foreground">节省率</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">北京</div>
                <div className="text-xs text-muted-foreground">Top节省城市</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">万豪</div>
                <div className="text-xs text-muted-foreground">Top节省酒店</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="col-span-4">
          <div className="section-card h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">待办审批</h3>
              <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                {pendingApprovals.length}
              </span>
            </div>
            <div className="space-y-3">
              {pendingApprovals.map((approval, index) => (
                <div key={index} className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{approval.title}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {approval.deadline}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">{approval.hotel}</div>
                  <div className="text-xs text-warning mt-1">{approval.reason}</div>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="w-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    立即审批
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
