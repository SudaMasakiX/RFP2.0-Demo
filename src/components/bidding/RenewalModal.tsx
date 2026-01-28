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
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import type { RenewalTask } from '@/types/bidding';

interface RenewalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: RenewalTask | null;
  mode: 'confirm' | 'adjust';
}

export function RenewalModal({ open, onOpenChange, task, mode }: RenewalModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [newPrice, setNewPrice] = useState('');
  const [reason, setReason] = useState('');

  if (!task) return null;

  const hasIncrease = task.priceChange > 0;
  const hasDecrease = task.priceChange < 0;

  if (mode === 'adjust') {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              申请调价
              <Badge variant="outline" className="text-xs bg-info/10 text-info">
                续约
              </Badge>
            </DialogTitle>
            <DialogDescription>
              请填写您期望的价格及调价原因
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="bg-muted/30 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">当前建议价:</span>
                <span className="font-medium">¥{task.suggestedPrice}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPrice">期望续约价格</Label>
              <Input
                id="newPrice"
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="¥"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">调价原因</Label>
              <Textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="请说明调价原因，如：市场行情变化、经营成本上升等..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button disabled={!newPrice || !reason}>
              提交调价申请
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            续约确认函
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Contract Info */}
          <div className="border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b">
              <span className="font-medium">{task.projectName}</span>
              <Badge variant="outline" className="text-xs">
                {task.enterpriseName}
              </Badge>
            </div>

            <div className="text-sm text-muted-foreground">
              协议有效期延长至 2026年12月31日
            </div>
          </div>

          {/* Price Comparison */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 text-sm font-medium">
              价格条款对比
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">2025年协议价</div>
                  <div className="text-lg font-semibold">¥{task.lastYearPrice}</div>
                </div>
                <div className="text-2xl text-muted-foreground">→</div>
                <div className="space-y-1 text-right">
                  <div className="text-xs text-muted-foreground">2026年续约价</div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-lg font-semibold">¥{task.suggestedPrice}</span>
                    {hasIncrease && (
                      <span className="inline-flex items-center text-xs text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                        +{task.priceChange}%
                      </span>
                    )}
                    {hasDecrease && (
                      <span className="inline-flex items-center text-xs text-success bg-success/10 px-1.5 py-0.5 rounded">
                        <TrendingDown className="w-3 h-3 mr-0.5" />
                        {task.priceChange}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Terms */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 text-sm font-medium">
              其他条款
            </div>
            <div className="p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">早餐政策</span>
                <span>含双早 (维持不变)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">LRA保证</span>
                <span>继续适用</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">取消政策</span>
                <span>入住前24小时免费取消</span>
              </div>
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
            <Checkbox
              id="agree"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(!!checked)}
              className="mt-0.5"
            />
            <label htmlFor="agree" className="text-sm leading-relaxed cursor-pointer">
              我已仔细阅读上述续约条款，同意按新价格延续协议一年（至2026年12月31日）
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button disabled={!agreed} className="bg-info hover:bg-info/90">
            <CheckCircle className="w-4 h-4 mr-1" />
            电子签署并生效
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
