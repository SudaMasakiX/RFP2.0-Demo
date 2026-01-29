import { useState, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Building2, MapPin, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { DateSeasonSection } from '@/components/bidding/renewal-form/DateSeasonSection';
import { PriceBenefitSection } from '@/components/bidding/renewal-form/PriceBenefitSection';
import { StatusFooter } from '@/components/bidding/renewal-form/StatusFooter';
import { useChangeDetection } from '@/components/bidding/renewal-form/useChangeDetection';
import { MOCK_RENEWAL_DATA, type RenewalComparisonData } from '@/components/bidding/renewal-form/types';
import { toast } from 'sonner';

// Mock task data - in real app would fetch from API based on taskId
const MOCK_TASK = {
  id: '2',
  enterpriseName: '字节跳动科技',
  projectName: '字节2026协议续约',
  distance: '2.8km',
  deadline: '2026-02-10',
  daysLeft: 12,
  lastYearPrice: 480,
  suggestedPrice: 500,
  priceChange: 4.2,
  lastYearNights: 320,
};

export default function RenewalPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId');
  const mode = searchParams.get('mode') as 'confirm' | 'adjust' || 'confirm';

  const [data, setData] = useState<RenewalComparisonData>(MOCK_RENEWAL_DATA);
  const changeResult = useChangeDetection(data);

  const handleSeasonChange = useCallback((seasonId: string, field: 'from' | 'to', value: string) => {
    setData((prev) => ({
      ...prev,
      seasons: prev.seasons.map((s) =>
        s.id === seasonId ? { ...s, new: { ...s.new, [field]: value } } : s
      ),
    }));
  }, []);

  const handleBlackoutAdd = useCallback(() => {
    setData((prev) => ({
      ...prev,
      blackoutDates: {
        ...prev.blackoutDates,
        new: [...prev.blackoutDates.new, '新日期段'],
      },
    }));
  }, []);

  const handleBlackoutRemove = useCallback((index: number) => {
    setData((prev) => ({
      ...prev,
      blackoutDates: {
        ...prev.blackoutDates,
        new: prev.blackoutDates.new.filter((_, i) => i !== index),
      },
    }));
  }, []);

  const handleBlackoutChange = useCallback((index: number, value: string) => {
    setData((prev) => ({
      ...prev,
      blackoutDates: {
        ...prev.blackoutDates,
        new: prev.blackoutDates.new.map((d, i) => (i === index ? value : d)),
      },
    }));
  }, []);

  const handleRoomChange = useCallback(
    (roomId: string, field: 'basePrice' | 'seasonPrice' | 'breakfast' | 'lra', value: number | string | boolean) => {
      setData((prev) => ({
        ...prev,
        roomTypes: prev.roomTypes.map((r) =>
          r.id === roomId
            ? {
                ...r,
                [field]: { ...r[field], new: value },
              }
            : r
        ),
      }));
    },
    []
  );

  const handleSubmit = () => {
    if (changeResult.status === 'audit-required') {
      toast.info('变更申请已提交，等待企业审核');
    } else {
      toast.success('续约确认成功，协议已生效');
    }
    navigate('/bidding');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate('/bidding')}
              className="shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <h1 className="text-xl font-bold">
                  {mode === 'adjust' ? '续约条款变更' : '续约确认函'}
                </h1>
                <Badge variant="outline" className="text-xs bg-info/10 text-info">
                  {MOCK_TASK.enterpriseName}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {MOCK_TASK.projectName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {MOCK_TASK.distance}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  协议有效期延长至 2026年12月31日
                </span>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">去年协议价</div>
              <div className="text-lg font-semibold">¥{MOCK_TASK.lastYearPrice}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">建议续约价</div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-semibold text-primary">¥{MOCK_TASK.suggestedPrice}</span>
                {MOCK_TASK.priceChange > 0 ? (
                  <Badge variant="secondary" className="text-xs bg-success/10 text-success gap-0.5">
                    <TrendingUp className="w-3 h-3" />
                    +{MOCK_TASK.priceChange}%
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive gap-0.5">
                    <TrendingDown className="w-3 h-3" />
                    {MOCK_TASK.priceChange}%
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Left Column: Dates & Seasons */}
          <div className="section-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                1
              </div>
              <div>
                <h2 className="text-sm font-semibold">日期与旺季配置</h2>
                <p className="text-xs text-muted-foreground">调整不适用日期与旺季定义</p>
              </div>
            </div>
            <DateSeasonSection
              data={data}
              onSeasonChange={handleSeasonChange}
              onBlackoutAdd={handleBlackoutAdd}
              onBlackoutRemove={handleBlackoutRemove}
              onBlackoutChange={handleBlackoutChange}
            />
          </div>

          {/* Right Column: Price & Benefits */}
          <div className="section-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                2
              </div>
              <div>
                <h2 className="text-sm font-semibold">价格与权益配置</h2>
                <p className="text-xs text-muted-foreground">调整房型价格与早餐政策</p>
              </div>
            </div>
            <PriceBenefitSection data={data} onRoomChange={handleRoomChange} />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="section-card">
          <StatusFooter
            result={changeResult}
            onCancel={() => navigate('/bidding')}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </AppLayout>
  );
}
