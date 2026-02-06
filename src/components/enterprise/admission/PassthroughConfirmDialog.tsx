import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { HotelAdmission } from '@/types/admission';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PassthroughConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hotels: HotelAdmission[];
  onConfirm: () => void;
}

export function PassthroughConfirmDialog({ 
  open, 
  onOpenChange, 
  hotels,
  onConfirm 
}: PassthroughConfirmDialogProps) {
  const riskHotels = hotels.filter(h => h.status === 'risk');
  const blockedHotels = hotels.filter(h => h.status === 'blocked');
  
  const allRiskTags = [...new Set(hotels.flatMap(h => h.riskTags || []))];
  const allBlockReasons = [...new Set(blockedHotels.map(h => h.blockReason).filter(Boolean))];

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            确认放行风险/拦截酒店
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-4 text-left">
              <p>
                您即将放行 <strong>{hotels.length}</strong> 家酒店进入候选清单。
                请确认您已知悉以下风险：
              </p>
              
              {blockedHotels.length > 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm font-medium text-red-700 mb-2">
                    拦截酒店 ({blockedHotels.length} 家)
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {allBlockReasons.map((reason, idx) => (
                      <Badge key={idx} variant="destructive" className="text-xs">
                        {reason}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {riskHotels.length > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm font-medium text-amber-700 mb-2">
                    风险酒店 ({riskHotels.length} 家)
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {allRiskTags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs text-amber-700 border-amber-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <p className="text-sm text-muted-foreground">
                放行后，这些酒店将标记为"风险入选"，在后续评标中将显示风险提示。
              </p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="gap-1">
            <CheckCircle2 className="w-4 h-4" />
            确认放行
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
