import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  CheckCheck,
  Building2,
  Calendar,
  Clock,
  Filter,
  CheckCircle2,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { MOCK_HOTELS } from '@/components/hotel/group-rfp/mockData';
import { HotelBranchReviewGroup, ReviewHotelBranch, ReviewResult } from '@/components/hotel/group-rfp/HotelBranchReviewGroup';

// Build review data from mock hotels
const buildReviewData = (): ReviewHotelBranch[] =>
  MOCK_HOTELS.map((h, idx) => ({
    ...h,
    branchName: h.branchName,
    reviewResult: (idx < 3 ? 'approved' : idx === 3 ? 'rejected' : 'pending') as ReviewResult,
  }));

export default function GroupQuoteReview() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState<ReviewHotelBranch[]>(buildReviewData());
  const [cityFilter, setCityFilter] = useState('all');

  const cities = [...new Set(hotels.map((h) => h.city))];
  const filteredHotels = cityFilter === 'all' ? hotels : hotels.filter((h) => h.city === cityFilter);

  const totalCount = hotels.length;
  const approvedCount = hotels.filter((h) => h.reviewResult === 'approved').length;
  const rejectedCount = hotels.filter((h) => h.reviewResult === 'rejected').length;
  const pendingCount = hotels.filter((h) => h.reviewResult === 'pending').length;
  const progress = Math.round((approvedCount / totalCount) * 100);

  const allRooms = hotels.flatMap((h) => h.roomTypes);
  const totalRoomCount = allRooms.length;
  const filledRoomCount = allRooms.filter((r) => r.priceType === 'discount' ? !!r.discountRate : !!r.agreementPrice).length;

  const handleReview = (hotelId: string, result: ReviewResult) => {
    setHotels((prev) =>
      prev.map((h) => (h.id === hotelId ? { ...h, reviewResult: result } : h))
    );
  };

  const handleBatchApprove = () => {
    const pendingIds = filteredHotels.filter((h) => h.reviewResult === 'pending').map((h) => h.id);
    if (pendingIds.length === 0) {
      toast({ title: '没有待审核的酒店' });
      return;
    }
    setHotels((prev) =>
      prev.map((h) => (pendingIds.includes(h.id) ? { ...h, reviewResult: 'approved' as ReviewResult } : h))
    );
    toast({
      title: '批量审核完成',
      description: `已通过 ${pendingIds.length} 家酒店的报价审核`,
    });
  };

  const handleSubmit = () => {
    if (pendingCount > 0) {
      toast({
        title: `还有 ${pendingCount} 家酒店未审核`,
        description: '请完成所有酒店的审核后再提交',
        variant: 'destructive',
      });
      return;
    }
    toast({
      title: '审核结果提交成功',
      description: `${approvedCount} 家通过，${rejectedCount} 家驳回`,
    });
    navigate('/bidding');
  };

  return (
    <AppLayout>
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/bidding')} className="shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">首旅如家集团 — 酒店报价审核</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                集团总部审核各门店RFP报价 · 点击酒店查看房型报价详情
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleBatchApprove} disabled={pendingCount === 0} className="gap-1.5">
              <CheckCheck className="w-4 h-4" />
              一键通过待审核 ({pendingCount})
            </Button>
            <Button onClick={handleSubmit} className="gap-1.5">
              提交审核结果
            </Button>
          </div>
        </div>

        <div className="flex gap-4" style={{ height: 'calc(100vh - 140px)' }}>
          {/* Left: Info Panel */}
          <div className="w-72 shrink-0 space-y-4 overflow-y-auto pr-1">
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">审核概况</span>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-muted-foreground text-xs">企业名称</div>
                  <div className="font-medium mt-0.5">**科技有限公司</div>
                  <Badge variant="outline" className="text-xs mt-1">已脱敏</Badge>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">项目批次</div>
                  <div className="font-medium mt-0.5">2026年度Q1协议签约</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">协议类型</div>
                  <Badge variant="secondary" className="text-xs mt-1">新签RFP</Badge>
                </div>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-xs">审核截止</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-destructive" />
                  <span className="font-semibold text-destructive">2026-03-15</span>
                </div>
                <Badge variant="destructive" className="text-xs">剩余 13 天</Badge>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="text-muted-foreground text-xs">审核进度</div>
                <Progress value={progress} className="h-2" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{approvedCount}/{totalCount} 酒店</span>
                  <span className="font-semibold text-primary">{progress}%</span>
                </div>
                <div className="text-xs text-muted-foreground">{filledRoomCount}/{totalRoomCount} 房型已报价</div>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="text-muted-foreground text-xs">涉及城市</div>
                <div className="flex flex-wrap gap-1">
                  {cities.map((city) => (
                    <Badge key={city} variant="outline" className="text-xs">{city}</Badge>
                  ))}
                </div>
              </div>
            </Card>

            {/* Review Stats */}
            <Card className="p-5 space-y-3">
              <div className="font-semibold text-sm">审核统计</div>
              <Separator />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    已通过
                  </span>
                  <span className="font-bold text-lg">{approvedCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-destructive">
                    <XCircle className="w-4 h-4" />
                    已驳回
                  </span>
                  <span className="font-bold text-lg">{rejectedCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-amber-600">
                    <AlertCircle className="w-4 h-4" />
                    待审核
                  </span>
                  <span className="font-bold text-lg">{pendingCount}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Hotel Groups */}
          <div className="flex-1 min-w-0 overflow-y-auto space-y-3">
            {/* Toolbar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                <Select value={cityFilter} onValueChange={setCityFilter}>
                  <SelectTrigger className="h-8 w-28 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部城市</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-xs text-muted-foreground">
                共 {filteredHotels.length} 家酒店 · 点击展开查看房型报价
              </span>
            </div>

            {/* Hotel Groups */}
            <div className="space-y-2">
              {filteredHotels.map((hotel) => (
                <HotelBranchReviewGroup
                  key={hotel.id}
                  hotel={hotel}
                  onReview={(result) => handleReview(hotel.id, result)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
