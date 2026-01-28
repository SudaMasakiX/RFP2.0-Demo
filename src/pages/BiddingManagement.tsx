import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Filter,
  Clock,
  MapPin,
  Building2,
  TrendingUp,
  ChevronRight,
  Star,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RFPInvitation {
  id: string;
  enterpriseName: string;
  projectName: string;
  distance: string;
  isNearby: boolean;
  isHighValue: boolean;
  potentialNights: number;
  deadline: string;
  daysLeft: number;
  status: 'pending' | 'quoting' | 'quoted' | 'negotiating';
  lastUpdate?: string;
}

const rfpList: RFPInvitation[] = [
  {
    id: '1',
    enterpriseName: '华为技术有限公司',
    projectName: '华为2026新签项目',
    distance: '1.2km',
    isNearby: true,
    isHighValue: true,
    potentialNights: 1200,
    deadline: '2026-02-05',
    daysLeft: 7,
    status: 'pending',
  },
  {
    id: '2',
    enterpriseName: '字节跳动科技',
    projectName: '字节2026Q1项目',
    distance: '2.8km',
    isNearby: true,
    isHighValue: true,
    potentialNights: 890,
    deadline: '2026-02-03',
    daysLeft: 5,
    status: 'pending',
  },
  {
    id: '3',
    enterpriseName: '腾讯科技',
    projectName: '腾讯深圳总部续签',
    distance: '4.5km',
    isNearby: false,
    isHighValue: false,
    potentialNights: 450,
    deadline: '2026-02-10',
    daysLeft: 12,
    status: 'quoting',
  },
  {
    id: '4',
    enterpriseName: '美团点评',
    projectName: '美团2026差旅项目',
    distance: '3.2km',
    isNearby: false,
    isHighValue: true,
    potentialNights: 780,
    deadline: '2026-02-08',
    daysLeft: 10,
    status: 'quoted',
    lastUpdate: '已报价，等待企业评审',
  },
  {
    id: '5',
    enterpriseName: '阿里巴巴集团',
    projectName: '阿里杭州项目',
    distance: '0.8km',
    isNearby: true,
    isHighValue: true,
    potentialNights: 2100,
    deadline: '2026-02-15',
    daysLeft: 17,
    status: 'negotiating',
    lastUpdate: '企业发起议价，待回复',
  },
];

const statusConfig = {
  pending: { label: '待报价', className: 'bg-warning/10 text-warning border-warning/20' },
  quoting: { label: '报价中', className: 'bg-info/10 text-info border-info/20' },
  quoted: { label: '已报价', className: 'bg-success/10 text-success border-success/20' },
  negotiating: { label: '议价中', className: 'bg-portal-accent/10 text-portal-accent border-portal-accent/20' },
};

function RFPCard({ rfp }: { rfp: RFPInvitation }) {
  const status = statusConfig[rfp.status];
  
  return (
    <div className="section-card group hover:border-primary/30 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          {rfp.isNearby && (
            <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20">
              <MapPin className="w-3 h-3 mr-1" />
              {rfp.distance}
            </Badge>
          )}
          {rfp.isHighValue && (
            <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20">
              <Star className="w-3 h-3 mr-1" />
              高价值
            </Badge>
          )}
          {rfp.daysLeft <= 7 && (
            <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive border-destructive/20">
              <Clock className="w-3 h-3 mr-1" />
              {rfp.daysLeft}天后截止
            </Badge>
          )}
        </div>
        <span className={cn(
          'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
          status.className
        )}>
          {status.label}
        </span>
      </div>

      <div className="mb-3">
        <h3 className="font-semibold text-base">{rfp.projectName}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <Building2 className="w-3.5 h-3.5" />
          {rfp.enterpriseName}
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>预估 <span className="font-medium text-foreground">{rfp.potentialNights}</span> 间夜/年</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>截止 {rfp.deadline}</span>
        </div>
      </div>

      {rfp.lastUpdate && (
        <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 mb-3">
          {rfp.lastUpdate}
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        {rfp.status === 'pending' && (
          <Button size="sm" className="flex-1">
            <FileText className="w-4 h-4 mr-1" />
            立即报价
          </Button>
        )}
        {rfp.status === 'quoting' && (
          <Button size="sm" className="flex-1">
            继续填写
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        {rfp.status === 'quoted' && (
          <Button size="sm" variant="outline" className="flex-1">
            查看报价
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        {rfp.status === 'negotiating' && (
          <Button size="sm" className="flex-1">
            进入议价
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
        <Button size="sm" variant="ghost">
          详情
        </Button>
      </div>
    </div>
  );
}

export default function BiddingManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">报价管理</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理收到的RFP邀请与报价进度
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">待处理邀请</div>
              <div className="text-2xl font-bold mt-1">12</div>
              <div className="text-xs text-warning mt-1">5个即将截止</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">报价中</div>
              <div className="text-2xl font-bold mt-1">3</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">已报价待评审</div>
              <div className="text-2xl font-bold mt-1">8</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">议价中</div>
              <div className="text-2xl font-bold mt-1">4</div>
              <div className="text-xs text-destructive mt-1">2个待回复</div>
            </div>
          </div>

          {/* Filters */}
          <div className="section-card">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索项目、企业名称..."
                  className="pl-9"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  3km内
                </Button>
                <Button variant="outline" size="sm" className="gap-1">
                  <Star className="w-3.5 h-3.5" />
                  高价值
                </Button>
                <Button variant="outline" size="sm" className="gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  即将截止
                </Button>
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* RFP Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">全部 (27)</TabsTrigger>
              <TabsTrigger value="pending">待报价 (12)</TabsTrigger>
              <TabsTrigger value="quoting">报价中 (3)</TabsTrigger>
              <TabsTrigger value="quoted">已报价 (8)</TabsTrigger>
              <TabsTrigger value="negotiating">议价中 (4)</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rfpList.map((rfp) => (
                  <RFPCard key={rfp.id} rfp={rfp} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="pending" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rfpList.filter(r => r.status === 'pending').map((rfp) => (
                  <RFPCard key={rfp.id} rfp={rfp} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="quoting" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rfpList.filter(r => r.status === 'quoting').map((rfp) => (
                  <RFPCard key={rfp.id} rfp={rfp} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="quoted" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rfpList.filter(r => r.status === 'quoted').map((rfp) => (
                  <RFPCard key={rfp.id} rfp={rfp} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="negotiating" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rfpList.filter(r => r.status === 'negotiating').map((rfp) => (
                  <RFPCard key={rfp.id} rfp={rfp} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
