import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Save, Send } from 'lucide-react';
import type { RFPTask, QuoteTemplate } from '@/types/bidding';

const mockTemplates: QuoteTemplate[] = [
  { id: '1', name: '标准商务模版', roomTypes: [] },
  { id: '2', name: '高端会议模版', roomTypes: [] },
  { id: '3', name: '长住优惠模版', roomTypes: [] },
];

interface RoomTypeRow {
  id: string;
  name: string;
  peakPrice: string;
  normalPrice: string;
  lowPrice: string;
  breakfast: string;
  lra: boolean;
}

interface RFPQuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: RFPTask | null;
}

export function RFPQuoteModal({ open, onOpenChange, task }: RFPQuoteModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [roomTypes, setRoomTypes] = useState<RoomTypeRow[]>([
    { id: '1', name: '标准大床房', peakPrice: '580', normalPrice: '480', lowPrice: '380', breakfast: '2', lra: true },
    { id: '2', name: '豪华双床房', peakPrice: '680', normalPrice: '580', lowPrice: '480', breakfast: '2', lra: true },
  ]);

  const addRoomType = () => {
    setRoomTypes([
      ...roomTypes,
      { id: Date.now().toString(), name: '', peakPrice: '', normalPrice: '', lowPrice: '', breakfast: '0', lra: false },
    ]);
  };

  const removeRoomType = (id: string) => {
    setRoomTypes(roomTypes.filter(rt => rt.id !== id));
  };

  const updateRoomType = (id: string, field: keyof RoomTypeRow, value: string | boolean) => {
    setRoomTypes(roomTypes.map(rt => 
      rt.id === id ? { ...rt, [field]: value } : rt
    ));
  };

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            智能报价表单
            <Badge variant="outline" className="text-xs">
              {task.projectName}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Template Selection */}
          <div className="space-y-2">
            <Label>引用模版</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger>
                <SelectValue placeholder="选择报价模版快速填充..." />
              </SelectTrigger>
              <SelectContent>
                {mockTemplates.map(template => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Season Price Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>房型价格配置</Label>
              <Button size="sm" variant="outline" onClick={addRoomType}>
                <Plus className="w-4 h-4 mr-1" />
                添加房型
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-3 font-medium">房型名称</th>
                    <th className="text-center p-3 font-medium">
                      <div className="flex flex-col">
                        <span>旺季价</span>
                        <span className="text-xs text-muted-foreground font-normal">7-8月</span>
                      </div>
                    </th>
                    <th className="text-center p-3 font-medium">
                      <div className="flex flex-col">
                        <span>平季价</span>
                        <span className="text-xs text-muted-foreground font-normal">3-6/9-11月</span>
                      </div>
                    </th>
                    <th className="text-center p-3 font-medium">
                      <div className="flex flex-col">
                        <span>淡季价</span>
                        <span className="text-xs text-muted-foreground font-normal">12-2月</span>
                      </div>
                    </th>
                    <th className="text-center p-3 font-medium">含早</th>
                    <th className="text-center p-3 font-medium">LRA</th>
                    <th className="text-center p-3 font-medium w-12"></th>
                  </tr>
                </thead>
                <tbody>
                  {roomTypes.map((rt) => (
                    <tr key={rt.id} className="border-t">
                      <td className="p-2">
                        <Input
                          value={rt.name}
                          onChange={(e) => updateRoomType(rt.id, 'name', e.target.value)}
                          placeholder="房型名称"
                          className="h-8"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={rt.peakPrice}
                          onChange={(e) => updateRoomType(rt.id, 'peakPrice', e.target.value)}
                          placeholder="¥"
                          className="h-8 text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={rt.normalPrice}
                          onChange={(e) => updateRoomType(rt.id, 'normalPrice', e.target.value)}
                          placeholder="¥"
                          className="h-8 text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={rt.lowPrice}
                          onChange={(e) => updateRoomType(rt.id, 'lowPrice', e.target.value)}
                          placeholder="¥"
                          className="h-8 text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Select 
                          value={rt.breakfast} 
                          onValueChange={(v) => updateRoomType(rt.id, 'breakfast', v)}
                        >
                          <SelectTrigger className="h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">无早</SelectItem>
                            <SelectItem value="1">单早</SelectItem>
                            <SelectItem value="2">双早</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-2 text-center">
                        <Checkbox
                          checked={rt.lra}
                          onCheckedChange={(checked) => updateRoomType(rt.id, 'lra', !!checked)}
                        />
                      </td>
                      <td className="p-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => removeRoomType(rt.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Blackout Dates */}
          <div className="space-y-2">
            <Label>Blackout 日期（不适用协议价）</Label>
            <Input placeholder="例如: 2026-02-10 至 2026-02-17 (春节), 2026-10-01 至 2026-10-07 (国庆)" />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label>备注说明</Label>
            <Input placeholder="其他需要说明的条款或条件..." />
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button variant="secondary">
            <Save className="w-4 h-4 mr-1" />
            暂存草稿
          </Button>
          <Button>
            <Send className="w-4 h-4 mr-1" />
            提交报价
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
