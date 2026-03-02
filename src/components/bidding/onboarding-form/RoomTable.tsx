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
  // Collect unique season names from all rooms
  const seasonNames = rooms.length > 0
    ? rooms[0].seasonPrices.map((sp) => sp.seasonName)
    : [];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Bed className="w-5 h-5 text-muted-foreground" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">核心房型与价格</h2>
            <p className="text-sm text-muted-foreground mt-0.5">房型配置、各 Season 价格与政策</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-sm h-7 font-medium px-3">
          {rooms.length} 个房型
        </Badge>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="text-sm font-semibold w-[140px]">房型名称</TableHead>
              <TableHead className="text-sm font-semibold w-[110px]">床型</TableHead>
              <TableHead className="text-sm font-semibold w-[70px] text-center">早餐</TableHead>
              <TableHead className="text-sm font-semibold w-[90px]">宽带</TableHead>
              <TableHead className="text-sm font-semibold w-[120px]">退改政策</TableHead>
              <TableHead className="text-sm font-semibold w-[80px] text-right">协议价</TableHead>
              {seasonNames.map((name) => (
                <TableHead key={name} className="text-sm font-semibold w-[80px] text-right">
                  {name}
                </TableHead>
              ))}
              <TableHead className="text-sm font-semibold w-[60px] text-center">LRA</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rooms.map((room) => (
              <TableRow key={room.id} className="hover:bg-muted/20">
                <TableCell className="font-semibold text-sm py-3">{room.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground py-3">{room.bedType}</TableCell>
                <TableCell className="py-3 text-center">
                  <Badge
                    variant="outline"
                    className={cn(
                      'text-xs h-6 font-medium',
                      room.breakfast === 'double' && 'bg-green-50 text-green-700 border-green-200',
                      room.breakfast === 'single' && 'bg-amber-50 text-amber-700 border-amber-200',
                      room.breakfast === 'none' && 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Coffee className="w-3 h-3 mr-1" />
                    {BREAKFAST_LABELS[room.breakfast]}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground py-3">
                  <span className="flex items-center gap-1">
                    <Wifi className="w-3.5 h-3.5" />
                    {room.wifi}
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <span
                    className={cn(
                      'text-xs',
                      room.cancelPolicy === '不可取消'
                        ? 'text-destructive font-semibold'
                        : 'text-muted-foreground'
                    )}
                  >
                    {room.cancelPolicy}
                  </span>
                </TableCell>
                <TableCell className="text-right py-3">
                  <span className="text-sm font-bold text-foreground">¥{room.basePrice}</span>
                </TableCell>
                {room.seasonPrices.map((sp) => (
                  <TableCell key={sp.seasonName} className="text-right py-3">
                    {sp.price != null ? (
                      <span className="text-sm font-bold text-amber-600">¥{sp.price}</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">--</span>
                    )}
                  </TableCell>
                ))}
                <TableCell className="text-center py-3">
                  {room.lra ? (
                    <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 text-xs h-6">
                      <Check className="w-3.5 h-3.5" />
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-muted text-muted-foreground border-border text-xs h-6">
                      <X className="w-3.5 h-3.5" />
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
