import { useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';
import type { RenewalTask } from '@/types/bidding';
import { DateSeasonSection } from './renewal-form/DateSeasonSection';
import { PriceBenefitSection } from './renewal-form/PriceBenefitSection';
import { StatusFooter } from './renewal-form/StatusFooter';
import { useChangeDetection } from './renewal-form/useChangeDetection';
import { MOCK_RENEWAL_DATA, type RenewalComparisonData } from './renewal-form/types';
import { toast } from 'sonner';

interface RenewalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: RenewalTask | null;
  mode: 'confirm' | 'adjust';
}

export function RenewalModal({ open, onOpenChange, task, mode }: RenewalModalProps) {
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
    onOpenChange(false);
  };

  if (!task) return null;

  // For adjust mode, show simplified view
  if (mode === 'adjust') {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              续约条款变更
              <Badge variant="outline" className="text-xs bg-info/10 text-info">
                {task.enterpriseName}
              </Badge>
            </DialogTitle>
            <DialogDescription>
              {task.projectName} · 协议有效期延长至 2026年12月31日
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto px-6">
            <div className="space-y-6 py-6">
              <DateSeasonSection
                data={data}
                onSeasonChange={handleSeasonChange}
                onBlackoutAdd={handleBlackoutAdd}
                onBlackoutRemove={handleBlackoutRemove}
                onBlackoutChange={handleBlackoutChange}
              />

              <PriceBenefitSection data={data} onRoomChange={handleRoomChange} />
            </div>
          </div>

          <div className="shrink-0 px-6 pb-6 bg-background">
            <StatusFooter
              result={changeResult}
              onCancel={() => onOpenChange(false)}
              onSubmit={handleSubmit}
            />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Confirm mode - show full comparison view
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            续约确认函
            <Badge variant="outline" className="text-xs bg-info/10 text-info">
              {task.enterpriseName}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            {task.projectName} · 协议有效期延长至 2026年12月31日
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6">
          <div className="space-y-6 py-6">
            <DateSeasonSection
              data={data}
              onSeasonChange={handleSeasonChange}
              onBlackoutAdd={handleBlackoutAdd}
              onBlackoutRemove={handleBlackoutRemove}
              onBlackoutChange={handleBlackoutChange}
            />

            <PriceBenefitSection data={data} onRoomChange={handleRoomChange} />
          </div>
        </div>

        <div className="shrink-0 px-6 pb-6 bg-background">
          <StatusFooter
            result={changeResult}
            onCancel={() => onOpenChange(false)}
            onSubmit={handleSubmit}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
