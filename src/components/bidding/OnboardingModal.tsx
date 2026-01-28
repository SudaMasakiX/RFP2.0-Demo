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
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle, AlertTriangle, Package, Coffee, Ban } from 'lucide-react';
import type { OnboardingTask } from '@/types/bidding';

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: OnboardingTask | null;
}

// Mock data for room types entered by TMC
const mockRoomTypes = [
  { id: '1', name: '标准大床房', price: 458, breakfast: 2, lra: true },
  { id: '2', name: '豪华双床房', price: 528, breakfast: 2, lra: true },
  { id: '3', name: '商务套房', price: 788, breakfast: 2, lra: false },
];

export function OnboardingModal({ open, onOpenChange, task }: OnboardingModalProps) {
  const [showErrorForm, setShowErrorForm] = useState(false);
  const [errorDescription, setErrorDescription] = useState('');

  if (!task) return null;

  if (showErrorForm) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              报告信息错误
            </DialogTitle>
            <DialogDescription>
              请描述您发现的错误，我们将通知 {task.tmcName} 进行修正
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>错误描述</Label>
              <Textarea
                value={errorDescription}
                onChange={(e) => setErrorDescription(e.target.value)}
                placeholder="请详细描述哪些信息有误，例如：&#10;- 标准大床房价格应为 ¥488 而非 ¥458&#10;- 商务套房应包含双早"
                rows={5}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowErrorForm(false)}>
              返回
            </Button>
            <Button 
              variant="destructive"
              disabled={!errorDescription.trim()}
            >
              提交报错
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
            <Package className="w-5 h-5" />
            上架信息确认
          </DialogTitle>
          <DialogDescription>
            以下信息由 {task.tmcName} 代录，请核对后确认
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Project Info */}
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div>
              <div className="font-medium">{task.projectName}</div>
              <div className="text-sm text-muted-foreground">{task.enterpriseName}</div>
            </div>
            <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
              剩余 {task.autoEffectHours}小时 自动生效
            </Badge>
          </div>

          {/* Room Types List */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 text-sm font-medium flex items-center justify-between">
              <span>房型信息</span>
              <span className="text-xs text-muted-foreground">{mockRoomTypes.length} 个房型</span>
            </div>
            <div className="divide-y">
              {mockRoomTypes.map((room) => (
                <div key={room.id} className="p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="font-medium">{room.name}</div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Coffee className="w-3 h-3" />
                        {room.breakfast === 0 ? '无早' : room.breakfast === 1 ? '单早' : '双早'}
                      </span>
                      {room.lra ? (
                        <Badge variant="outline" className="text-[10px] h-4 bg-success/10 text-success border-success/20">
                          LRA
                        </Badge>
                      ) : (
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Ban className="w-3 h-3" />
                          无LRA
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold">¥{room.price}</div>
                    <div className="text-xs text-muted-foreground">/晚</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Note */}
          <div className="p-3 bg-info/5 border border-info/20 rounded-lg text-sm text-info">
            如不操作，系统将在 {task.autoEffectHours} 小时后自动确认并生效
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button 
            variant="outline" 
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setShowErrorForm(true)}
          >
            <AlertTriangle className="w-4 h-4 mr-1" />
            一键报错
          </Button>
          <Button className="bg-warning hover:bg-warning/90 text-warning-foreground">
            <CheckCircle className="w-4 h-4 mr-1" />
            确认无误并上架
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
