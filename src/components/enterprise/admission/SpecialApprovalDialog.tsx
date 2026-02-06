import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { HotelAdmission } from '@/types/admission';
import { FileQuestion, Building2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface SpecialApprovalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hotels: HotelAdmission[];
  onConfirm: (reason: string) => void;
}

export function SpecialApprovalDialog({ 
  open, 
  onOpenChange, 
  hotels,
  onConfirm 
}: SpecialApprovalDialogProps) {
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    onConfirm(reason);
    setReason('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileQuestion className="w-5 h-5 text-primary" />
            申请特批
          </DialogTitle>
          <DialogDescription>
            为以下 {hotels.length} 家酒店申请特批入选。
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="max-h-40 overflow-y-auto space-y-2">
            {hotels.map((hotel) => (
              <div 
                key={hotel.id}
                className="p-3 bg-muted/50 rounded-lg flex items-start justify-between"
              >
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{hotel.hotelName}</p>
                    <p className="text-xs text-muted-foreground">
                      {hotel.city} · {hotel.district}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {hotel.status === 'blocked' && hotel.blockReason && (
                    <Badge variant="destructive" className="text-xs">
                      {hotel.blockReason}
                    </Badge>
                  )}
                  {hotel.riskTags?.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs text-amber-700 border-amber-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5" />
              <div className="text-sm text-amber-700">
                <p className="font-medium">特批说明</p>
                <p className="text-xs mt-1">
                  特批申请将发送至管理员审核，审核通过后酒店将进入候选清单并标记"特批入选"。
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>申请理由 <span className="text-destructive">*</span></Label>
            <Textarea 
              placeholder="请说明为什么这些酒店需要特批入选..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!reason.trim()}
          >
            提交申请
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
