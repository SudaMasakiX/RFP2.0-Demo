import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, X, Bed, Coffee, Wifi } from 'lucide-react';
import type { OnboardingRoomType } from './types';
import { BREAKFAST_LABELS } from './types';
import { cn } from '@/lib/utils';

interface RoomTableProps {
  rooms: OnboardingRoomType[];
}

export function RoomTable({ rooms }: RoomTableProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium flex items-center gap-2 text-foreground">
        <Bed className="w-4 h-4 text-muted-foreground" />
        核心房型与价格
        <Badge variant="secondary" className="text-[10px] h-4 font-normal">
          {rooms.length} 个房型
        </Badge>
      </h4>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="text-xs font-medium w-[140px]">房型名称</TableHead>
              <TableHead className="text-xs font-medium w-[100px]">床型</TableHead>
              <TableHead className="text-xs font-medium w-[60px] text-center">早餐</TableHead>
              <TableHead className="text-xs font-medium w-[80px]">宽带</TableHead>
              <TableHead className="text-xs font-medium w-[120px]">退改政策</TableHead>
              <TableHead className="text-xs font-medium w-[90px] text-right">协议价</TableHead>
              <TableHead className="text-xs font-medium w-[90px] text-right">旺季价</TableHead>
              <TableHead className="text-xs font-medium w-[60px] text-center">LRA</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rooms.map((room) => (
              <TableRow key={room.id} className="hover:bg-muted/20">
                <TableCell className="font-medium text-sm py-3">{room.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground py-3">{room.bedType}</TableCell>
                <TableCell className="py-3 text-center">
                  <Badge
                    variant="outline"
                    className={cn(
                      'text-[10px] h-5 font-normal',
                      room.breakfast === 'double' && 'bg-green-50 text-green-700 border-green-200',
                      room.breakfast === 'single' && 'bg-amber-50 text-amber-700 border-amber-200',
                      room.breakfast === 'none' && 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Coffee className="w-3 h-3 mr-0.5" />
                    {BREAKFAST_LABELS[room.breakfast]}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground py-3">
                  <span className="flex items-center gap-1">
                    <Wifi className="w-3 h-3" />
                    {room.wifi}
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <span
                    className={cn(
                      'text-xs',
                      room.cancelPolicy === '不可取消'
                        ? 'text-destructive font-medium'
                        : 'text-muted-foreground'
                    )}
                  >
                    {room.cancelPolicy}
                  </span>
                </TableCell>
                <TableCell className="text-right py-3">
                  <span className="text-sm font-semibold text-foreground">¥{room.basePrice}</span>
                </TableCell>
                <TableCell className="text-right py-3">
                  {room.seasonPrice ? (
                    <span className="text-sm font-semibold text-amber-600">¥{room.seasonPrice}</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">--</span>
                  )}
                </TableCell>
                <TableCell className="text-center py-3">
                  {room.lra ? (
                    <Badge
                      variant="outline"
                      className="bg-green-50 text-green-600 border-green-200 text-[10px] h-5"
                    >
                      <Check className="w-3 h-3" />
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="bg-muted text-muted-foreground border-border text-[10px] h-5"
                    >
                      <X className="w-3 h-3" />
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
