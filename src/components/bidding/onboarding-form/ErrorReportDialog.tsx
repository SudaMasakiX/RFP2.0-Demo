import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle } from 'lucide-react';

interface ErrorReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tmcName: string;
}

const ERROR_TYPES = [
  { id: 'price', label: '价格错误' },
  { id: 'room', label: '房型信息错误/缺失' },
  { id: 'date', label: '日期/时段错误' },
  { id: 'policy', label: '退改政策错误' },
  { id: 'contact', label: '联系方式错误' },
  { id: 'other', label: '其他问题' },
];

export function ErrorReportDialog({ open, onOpenChange, tmcName }: ErrorReportDialogProps) {
  const [selectedErrors, setSelectedErrors] = useState<string[]>([]);
  const [description, setDescription] = useState('');

  const toggleError = (id: string) => {
    setSelectedErrors((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    // Handle submission logic here
    console.log('Submitting error report:', { selectedErrors, description });
    onOpenChange(false);
  };

  const canSubmit = selectedErrors.length > 0 || description.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" />
            报告信息错误
          </DialogTitle>
          <DialogDescription>
            请选择错误类型并描述问题，我们将通知 {tmcName} 进行修正
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Error Type Selection */}
          <div className="space-y-2">
            <Label className="text-sm">错误类型 (可多选)</Label>
            <div className="grid grid-cols-2 gap-2">
              {ERROR_TYPES.map((type) => (
                <div
                  key={type.id}
                  className="flex items-center space-x-2 p-2 rounded-md border border-border hover:bg-muted/50 cursor-pointer"
                  onClick={() => toggleError(type.id)}
                >
                  <Checkbox
                    id={type.id}
                    checked={selectedErrors.includes(type.id)}
                    onCheckedChange={() => toggleError(type.id)}
                  />
                  <label
                    htmlFor={type.id}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label>详细描述</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="请详细描述哪些信息有误，例如：&#10;- 豪华大床房价格应为 ¥488 而非 ¥458&#10;- 行政套房应包含双早而非单早"
              rows={4}
              className="text-sm"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button variant="destructive" disabled={!canSubmit} onClick={handleSubmit}>
            提交报错
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
