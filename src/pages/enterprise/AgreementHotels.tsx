import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { ViewModeToggle, type ViewMode } from '@/components/shared/ViewModeToggle';
import { HotelMapView, type MapHotel } from '@/components/shared/HotelMapView';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Building2, 
  CheckCircle2, 
  Clock,
  TrendingUp,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Search,
  Filter,
  Download,
  Star,
  MapPin,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AgreementHotel {
  id: string;
  hotelName: string;
  hotelGroup?: string;
  city: string;
  district: string;
  starRating: number;
  roomCount: number;
  latitude?: number;
  longitude?: number;
  status: 'active' | 'expiring' | 'expired';
  contractEnd: string;
  healthScore: number;
  riskTags?: string[];
  contactName?: string;
  contactPhone?: string;
  lastYearNights?: number;
  agreementPrice?: number;
  savingsRate?: number;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  active: { label: '生效中', className: 'bg-emerald-100 text-emerald-700' },
  expiring: { label: '即将到期', className: 'bg-amber-100 text-amber-700' },
  expired: { label: '已过期', className: 'bg-red-100 text-red-700' },
};

const mockAgreementHotels: AgreementHotel[] = [
  {
    id: 'ah-1', hotelName: '北京国贸大酒店', hotelGroup: '万豪集团', city: '北京', district: '朝阳区',
    starRating: 5, roomCount: 320, latitude: 39.9087, longitude: 116.4605,
    status: 'active', contractEnd: '2026-12-31', healthScore: 95,
    contactName: '张经理', contactPhone: '138****1234', lastYearNights: 1200,
    agreementPrice: 680, savingsRate: 22,
  },
  {
    id: 'ah-2', hotelName: '上海浦东丽思卡尔顿', hotelGroup: '万豪集团', city: '上海', district: '浦东新区',
    starRating: 5, roomCount: 285, latitude: 31.2361, longitude: 121.5070,
    status: 'active', contractEnd: '2026-12-31', healthScore: 78,
    riskTags: ['价格不一致', '拒单率偏高'],
    contactName: '李总监', contactPhone: '139****5678', lastYearNights: 890,
    agreementPrice: 880, savingsRate: 18,
  },
  {
    id: 'ah-3', hotelName: '深圳福田希尔顿', hotelGroup: '希尔顿集团', city: '深圳', district: '福田区',
    starRating: 5, roomCount: 250, latitude: 22.5350, longitude: 114.0555,
    status: 'expiring', contractEnd: '2026-03-31', healthScore: 80,
    riskTags: ['LRA达成率低'],
    contactName: '王经理', contactPhone: '137****9012', lastYearNights: 650,
    agreementPrice: 720, savingsRate: 15,
  },
  {
    id: 'ah-4', hotelName: '广州天河万怡酒店', hotelGroup: '万豪集团', city: '广州', district: '天河区',
    starRating: 4, roomCount: 180, latitude: 23.1291, longitude: 113.2644,
    status: 'active', contractEnd: '2026-12-31', healthScore: 92,
    contactName: '陈经理', contactPhone: '136****3456', lastYearNights: 450,
    agreementPrice: 480, savingsRate: 20,
  },
  {
    id: 'ah-5', hotelName: '成都太古里博舍', hotelGroup: '太古集团', city: '成都', district: '锦江区',
    starRating: 5, roomCount: 100, latitude: 30.6500, longitude: 104.0800,
    status: 'active', contractEnd: '2026-12-31', healthScore: 88,
    contactName: '刘总', contactPhone: '135****7890', lastYearNights: 320,
    agreementPrice: 920, savingsRate: 25,
  },
  {
    id: 'ah-6', hotelName: '杭州西溪喜来登', hotelGroup: '万豪集团', city: '杭州', district: '西湖区',
    starRating: 5, roomCount: 380, latitude: 30.2800, longitude: 120.0600,
    status: 'expiring', contractEnd: '2026-02-28', healthScore: 72,
    riskTags: ['价格偏高'],
    contactName: '赵经理', contactPhone: '133****4567', lastYearNights: 780,
    agreementPrice: 650, savingsRate: 12,
  },
  {
    id: 'ah-7', hotelName: '南京金陵饭店', hotelGroup: '金陵集团', city: '南京', district: '鼓楼区',
    starRating: 5, roomCount: 600, latitude: 32.0603, longitude: 118.7969,
    status: 'expired', contractEnd: '2025-12-31', healthScore: 65,
    riskTags: ['已过期', '待续签'],
    contactName: '孙经理', contactPhone: '131****8901', lastYearNights: 560,
    agreementPrice: 520, savingsRate: 16,
  },
  {
    id: 'ah-8', hotelName: '武汉光谷凯悦', hotelGroup: '凯悦集团', city: '武汉', district: '东湖高新区',
    starRating: 5, roomCount: 300, latitude: 30.5000, longitude: 114.3900,
    status: 'active', contractEnd: '2026-12-31', healthScore: 90,
    contactName: '周经理', contactPhone: '132****2345', lastYearNights: 400,
    agreementPrice: 580, savingsRate: 19,
  },
  {
    id: 'ah-9', hotelName: '西安威斯汀大酒店', hotelGroup: '万豪集团', city: '西安', district: '高新区',
    starRating: 5, roomCount: 350, latitude: 34.2300, longitude: 108.8800,
    status: 'active', contractEnd: '2026-12-31', healthScore: 86,
    contactName: '吴经理', contactPhone: '134****6789', lastYearNights: 350,
    agreementPrice: 560, savingsRate: 21,
  },
  {
    id: 'ah-10', hotelName: '重庆解放碑洲际', hotelGroup: '洲际集团', city: '重庆', district: '渝中区',
    starRating: 5, roomCount: 420, latitude: 29.5600, longitude: 106.5500,
    status: 'active', contractEnd: '2026-12-31', healthScore: 83,
    contactName: '郑经理', contactPhone: '130****0123', lastYearNights: 280,
    agreementPrice: 620, savingsRate: 17,
  },
];

const statusToMapStatus: Record<string, string> = {
  active: 'passed',
  expiring: 'risk',
  expired: 'blocked',
};

export default function AgreementHotelsPage() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const stats = {
    total: mockAgreementHotels.length,
    active: mockAgreementHotels.filter(h => h.status === 'active').length,
    expiring: mockAgreementHotels.filter(h => h.status === 'expiring').length,
    expired: mockAgreementHotels.filter(h => h.status === 'expired').length,
  };

  const filteredHotels = mockAgreementHotels.filter(h => {
    if (statusFilter && h.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return h.hotelName.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.hotelGroup?.toLowerCase().includes(q);
    }
    return true;
  });

  const mapHotels: MapHotel[] = filteredHotels.map(h => ({
    id: h.id,
    hotelName: h.hotelName,
    hotelGroup: h.hotelGroup,
    city: h.city,
    district: h.district,
    starRating: h.starRating,
    roomCount: h.roomCount,
    latitude: h.latitude,
    longitude: h.longitude,
    status: statusToMapStatus[h.status] || 'passed',
    riskTags: h.riskTags,
    contactName: h.contactName,
    contactPhone: h.contactPhone,
    lastYearNights: h.lastYearNights,
  }));

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => navigate('/enterprise')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">协议酒店资产</h1>
                <p className="text-muted-foreground text-sm">全部协议酒店的列表与地图视图</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                导出
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className={cn('cursor-pointer transition-all', !statusFilter && 'ring-2 ring-primary')}
              onClick={() => setStatusFilter(null)}>
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.total}</p>
                    <p className="text-sm text-muted-foreground">全部酒店</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={cn('cursor-pointer transition-all', statusFilter === 'active' && 'ring-2 ring-emerald-500')}
              onClick={() => setStatusFilter(statusFilter === 'active' ? null : 'active')}>
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
                    <p className="text-sm text-muted-foreground">生效中</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={cn('cursor-pointer transition-all', statusFilter === 'expiring' && 'ring-2 ring-amber-500')}
              onClick={() => setStatusFilter(statusFilter === 'expiring' ? null : 'expiring')}>
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-600">{stats.expiring}</p>
                    <p className="text-sm text-muted-foreground">即将到期</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={cn('cursor-pointer transition-all', statusFilter === 'expired' && 'ring-2 ring-red-500')}
              onClick={() => setStatusFilter(statusFilter === 'expired' ? null : 'expired')}>
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-600">{stats.expired}</p>
                    <p className="text-sm text-muted-foreground">已过期</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索酒店名称、城市、集团..."
                  className="pl-9 w-80"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
            <ViewModeToggle mode={viewMode} onModeChange={setViewMode} />
          </div>

          {/* Content */}
          {viewMode === 'list' ? (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>酒店名称</TableHead>
                      <TableHead>城市</TableHead>
                      <TableHead>星级</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>协议到期</TableHead>
                      <TableHead>健康分</TableHead>
                      <TableHead>去年间夜</TableHead>
                      <TableHead>协议价</TableHead>
                      <TableHead>节省率</TableHead>
                      <TableHead>风险标签</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHotels.map((hotel) => (
                      <TableRow key={hotel.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <span className="font-medium">{hotel.hotelName}</span>
                            {hotel.hotelGroup && (
                              <span className="text-xs text-muted-foreground ml-2">{hotel.hotelGroup}</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1 text-sm">
                            <MapPin className="w-3 h-3" />
                            {hotel.city} · {hotel.district}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-0.5 text-sm">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            {hotel.starRating}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn('text-xs', statusConfig[hotel.status].className)}>
                            {statusConfig[hotel.status].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{hotel.contractEnd}</TableCell>
                        <TableCell>
                          <span className={cn(
                            'text-sm font-medium',
                            hotel.healthScore >= 90 ? 'text-emerald-600' :
                            hotel.healthScore >= 80 ? 'text-amber-600' : 'text-red-600'
                          )}>
                            {hotel.healthScore}分
                          </span>
                        </TableCell>
                        <TableCell className="text-sm">{hotel.lastYearNights || '-'}</TableCell>
                        <TableCell className="text-sm">¥{hotel.agreementPrice}</TableCell>
                        <TableCell>
                          <span className="text-sm text-emerald-600 font-medium">{hotel.savingsRate}%</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {hotel.riskTags?.map((tag, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs text-amber-700 border-amber-200 bg-amber-50">
                                {tag}
                              </Badge>
                            )) || <span className="text-xs text-muted-foreground">—</span>}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <HotelMapView
              hotels={mapHotels}
              onSelectHotel={(hotel) => {}}
              className="h-[600px]"
            />
          )}
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
