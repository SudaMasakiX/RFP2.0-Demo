import { useState } from 'react';
import { ExpiringHotel } from '@/types/batch';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Calendar, 
  Zap, 
  TrendingUp,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExpiringHotelListProps {
  hotels: ExpiringHotel[];
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  onToggleQuickTrack: (id: string, isQuick: boolean) => void;
}

export function ExpiringHotelList({ 
  hotels, 
  selectedIds, 
  onSelectionChange,
  onToggleQuickTrack
}: ExpiringHotelListProps) {
  const allSelected = hotels.length > 0 && selectedIds.length === hotels.length;

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(hotels.map(h => h.id));
    }
  };

  const toggleOne = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter(i => i !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  const quickCount = hotels.filter(h => h.isQuickRenewalCandidate).length;
  const standardCount = hotels.length - quickCount;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            共 {hotels.length} 家到期酒店
          </span>
          <Badge variant="secondary" className="gap-1">
            <Zap className="w-3 h-3 text-amber-500" />
            {quickCount} 家符合快速续签
          </Badge>
          <Badge variant="outline">
            {standardCount} 家标准续签
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground">
          已选 {selectedIds.length} 家
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-12">
                <Checkbox 
                  checked={allSelected}
                  onCheckedChange={toggleAll}
                />
              </TableHead>
              <TableHead>酒店信息</TableHead>
              <TableHead>到期时间</TableHead>
              <TableHead>去年价格</TableHead>
              <TableHead>去年间夜</TableHead>
              <TableHead>合规评分</TableHead>
              <TableHead>续签通道</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hotels.map((hotel) => (
              <TableRow 
                key={hotel.id}
                className={cn(
                  'hover:bg-muted/30',
                  hotel.daysToExpiry <= 30 && 'bg-amber-50/50'
                )}
              >
                <TableCell>
                  <Checkbox 
                    checked={selectedIds.includes(hotel.id)}
                    onCheckedChange={() => toggleOne(hotel.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">{hotel.hotelName}</p>
                      <p className="text-xs text-muted-foreground">
                        {hotel.hotelGroup && `${hotel.hotelGroup} · `}{hotel.city}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className={cn(
                      'text-sm',
                      hotel.daysToExpiry <= 30 && 'text-amber-600 font-medium'
                    )}>
                      {hotel.expiryDate}
                    </span>
                  </div>
                  {hotel.daysToExpiry <= 30 && (
                    <span className="text-xs text-amber-600 flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3" />
                      {hotel.daysToExpiry}天后到期
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <span className="font-medium">¥{hotel.lastYearPrice}</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-muted-foreground" />
                    {hotel.lastYearNights}
                  </div>
                </TableCell>
                <TableCell>
                  <div className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
                    hotel.complianceScore >= 90 ? 'bg-emerald-100 text-emerald-700' :
                    hotel.complianceScore >= 70 ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  )}>
                    {hotel.complianceScore}分
                  </div>
                </TableCell>
                <TableCell>
                  <Button
                    variant={hotel.isQuickRenewalCandidate ? 'default' : 'outline'}
                    size="sm"
                    className="gap-1 h-7"
                    onClick={() => onToggleQuickTrack(hotel.id, !hotel.isQuickRenewalCandidate)}
                  >
                    {hotel.isQuickRenewalCandidate ? (
                      <>
                        <Zap className="w-3 h-3" />
                        快速续签
                      </>
                    ) : (
                      <>标准续签</>
                    )}
                  </Button>
                  {hotel.quickRenewalReason && hotel.isQuickRenewalCandidate && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {hotel.quickRenewalReason}
                    </p>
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
