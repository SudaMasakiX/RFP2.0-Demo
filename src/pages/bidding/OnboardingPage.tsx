import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, Package, Building2, ArrowLeft, MapPin, Star } from 'lucide-react';
import { MOCK_ONBOARDING_DATA } from '@/components/bidding/onboarding-form/types';
import { CountdownBadge } from '@/components/bidding/onboarding-form/CountdownBadge';
import { ValiditySection } from '@/components/bidding/onboarding-form/ValiditySection';
import { RoomTable } from '@/components/bidding/onboarding-form/RoomTable';
import { HotelInfoSection } from '@/components/bidding/onboarding-form/HotelInfoSection';
import { ErrorReportDialog } from '@/components/bidding/onboarding-form/ErrorReportDialog';
import { toast } from 'sonner';

const SERVICE_PROMISE_LABELS: Record<string, string> = {
  free_upgrade: '免费升房',
  late_checkout: '延迟退房',
  welcome_fruit: '欢迎水果',
  free_minibar: '免费迷你吧',
  airport_transfer: '接送机',
  meeting_room: '免费会议室',
  laundry: '免费洗衣',
  gym_spa: '健身/SPA',
};

// Mock task data
const MOCK_TASK = {
  id: '3',
  enterpriseName: '腾讯科技',
  projectName: '腾讯深圳托管上架',
  distance: '4.5km',
  deadline: '2026-02-03',
  daysLeft: 5,
  roomTypesCount: 3,
  autoEffectHours: 23,
  tmcName: '差旅壹号',
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId');
  
  const [showErrorDialog, setShowErrorDialog] = useState(false);

  const handleConfirm = () => {
    toast.success('信息确认成功，上架已生效');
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
                <Package className="w-5 h-5" />
                <h1 className="text-xl font-bold">上架信息确认</h1>
                <Badge className="bg-warning/20 text-warning border-warning/30 hover:bg-warning/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning mr-1.5 animate-pulse"></span>
                  托管上架待确认
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {MOCK_TASK.projectName}
                </span>
                <span>{MOCK_TASK.enterpriseName}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {MOCK_TASK.distance}
                </span>
                <span className="text-muted-foreground">
                  <span className="font-medium text-foreground">{MOCK_TASK.tmcName}</span> 代录
                </span>
              </div>
            </div>
          </div>

          {/* Countdown & Actions */}
          <div className="flex items-center gap-4">
            <CountdownBadge hours={MOCK_TASK.autoEffectHours} />
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="text-destructive hover:text-destructive hover:bg-destructive/5 border-destructive/30"
                onClick={() => setShowErrorDialog(true)}
              >
                <AlertTriangle className="w-4 h-4 mr-1.5" />
                信息有误，一键报错
              </Button>
              <Button 
                className="bg-warning hover:bg-warning/90 text-warning-foreground"
                onClick={handleConfirm}
              >
                <CheckCircle className="w-4 h-4 mr-1.5" />
                确认无误，立即上架
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-warning/20 rounded-lg px-4 py-3">
          <p className="text-sm text-muted-foreground">
            以上信息由 TMC 运营人员代录，请仔细核对。如有误请点击"信息有误，一键报错"按钮退回修改。
          </p>
        </div>

        {/* Single Form Container */}
        <div className="bg-background border border-border rounded-lg">
          {/* Top: 2-column — Left: 协议期与规则, Right: 酒店基础信息 & 结算收款 */}
          <div className="grid grid-cols-2 gap-0 border-b border-border">
            <div className="p-6 border-r border-border">
              <ValiditySection data={MOCK_ONBOARDING_DATA} />
            </div>
            <div className="p-6">
              <HotelInfoSection data={MOCK_ONBOARDING_DATA} />
            </div>
          </div>

          {/* Section B: 核心房型与价格 */}
          <div className="p-6 border-b border-border">
            <RoomTable rooms={MOCK_ONBOARDING_DATA.roomTypes} />
          </div>

          {/* Section D: 服务承诺 */}
          {MOCK_ONBOARDING_DATA.servicePromises.length > 0 && (
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-border">
                  <Star className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">服务承诺</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">酒店提供的增值服务项</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MOCK_ONBOARDING_DATA.servicePromises.map((key) => (
                    <Badge key={key} variant="outline" className="text-sm py-1.5 px-3 font-medium bg-primary/5 text-primary border-primary/20">
                      <Star className="w-3.5 h-3.5 mr-1.5" />
                      {SERVICE_PROMISE_LABELS[key] || key}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Report Dialog */}
      <ErrorReportDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        tmcName={MOCK_TASK.tmcName}
      />
    </AppLayout>
  );
}