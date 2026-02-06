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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HotelAdmission } from '@/types/admission';
import { XCircle } from 'lucide-react';

interface RejectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hotels: HotelAdmission[];
  onConfirm: (reason: string, note: string) => void;
}

const rejectionReasons = [
  { value: 'quality_issue', label: '服务质量问题' },
  { value: 'price_too_high', label: '价格过高' },
  { value: 'location_mismatch', label: '位置不符合需求' },
  { value: 'compliance_issue', label: '合规问题' },
  { value: 'historical_complaint', label: '历史投诉记录' },
  { value: 'refused_to_participate', label: '酒店拒绝参与' },
  { value: 'other', label: '其他原因' },
];

export function RejectionDialog({ 
  open, 
  onOpenChange, 
  hotels,
  onConfirm 
}: RejectionDialogProps) {
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');

  const handleConfirm = () => {
    onConfirm(reason, note);
    setReason('');
    setNote('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <XCircle className="w-5 h-5 text-destructive" />
            剔除酒店
          </DialogTitle>
          <DialogDescription>
            您即将剔除 <strong>{hotels.length}</strong> 家酒店，请选择剔除原因。
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>剔除原因 <span className="text-destructive">*</span></Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="请选择原因" />
              </SelectTrigger>
              <SelectContent>
                {rejectionReasons.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label>补充说明</Label>
            <Textarea 
              placeholder="请输入补充说明（选填）"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleConfirm}
            disabled={!reason}
          >
            确认剔除
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
