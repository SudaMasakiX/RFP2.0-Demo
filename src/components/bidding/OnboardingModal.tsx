import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, Package, Building2, Star } from 'lucide-react';
import type { OnboardingTask } from '@/types/bidding';
import { MOCK_ONBOARDING_DATA } from './onboarding-form/types';
import { CountdownBadge } from './onboarding-form/CountdownBadge';
import { ValiditySection } from './onboarding-form/ValiditySection';
import { RoomTable } from './onboarding-form/RoomTable';
import { HotelInfoSection } from './onboarding-form/HotelInfoSection';
import { ErrorReportDialog } from './onboarding-form/ErrorReportDialog';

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

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: OnboardingTask | null;
}

export function OnboardingModal({ open, onOpenChange, task }: OnboardingModalProps) {
  const [showErrorDialog, setShowErrorDialog] = useState(false);

  if (!task) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-5xl h-[85vh] flex flex-col p-0 gap-0">
          {/* Sticky Header with Status */}
          <div className="shrink-0 border-b">
            {/* Status Bar */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-warning/20 px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge className="bg-warning/20 text-warning border-warning/30 hover:bg-warning/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning mr-1.5 animate-pulse"></span>
                    托管上架待确认
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{task.tmcName}</span> 代录
                  </span>
                </div>
                <CountdownBadge hours={task.autoEffectHours} />
              </div>
            </div>

            {/* Dialog Header */}
            <DialogHeader className="px-6 py-4">
              <DialogTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                上架信息确认
              </DialogTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Building2 className="w-4 h-4" />
                <span className="font-medium text-foreground">{task.projectName}</span>
                <span>·</span>
                <span>{task.enterpriseName}</span>
              </div>
            </DialogHeader>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Top: 2-column layout */}
            <div className="grid grid-cols-2 gap-6">
              {/* Left: 协议期与规则 */}
              <ValiditySection data={MOCK_ONBOARDING_DATA} />
              {/* Right: 酒店基础信息 & 结算收款 */}
              <HotelInfoSection data={MOCK_ONBOARDING_DATA} />
            </div>

            {/* Bottom: 房型与价格 */}
            <RoomTable rooms={MOCK_ONBOARDING_DATA.roomTypes} />

            {/* Bottom: 服务承诺 */}
            {MOCK_ONBOARDING_DATA.servicePromises.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-border">
                  <Star className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">服务承诺</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">酒店提供的增值服务项</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 p-4 bg-muted/20 rounded-lg border border-border/50">
                  {MOCK_ONBOARDING_DATA.servicePromises.map((key) => (
                    <Badge key={key} variant="outline" className="text-sm py-1.5 px-3 font-medium bg-primary/5 text-primary border-primary/20">
                      <Star className="w-3.5 h-3.5 mr-1.5" />
                      {SERVICE_PROMISE_LABELS[key] || key}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer */}
          <div className="shrink-0 border-t bg-muted/20 px-6 py-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                * 以上信息由 TMC 运营人员代录，请仔细核对。如有误请点击报错退回。
              </p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="text-destructive hover:text-destructive hover:bg-destructive/5 border-destructive/30"
                  onClick={() => setShowErrorDialog(true)}
                >
                  <AlertTriangle className="w-4 h-4 mr-1.5" />
                  信息有误，一键报错
                </Button>
                <Button className="bg-warning hover:bg-warning/90 text-warning-foreground">
                  <CheckCircle className="w-4 h-4 mr-1.5" />
                  确认无误，立即上架
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Error Report Dialog */}
      <ErrorReportDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        tmcName={task.tmcName}
      />
    </>
  );
}