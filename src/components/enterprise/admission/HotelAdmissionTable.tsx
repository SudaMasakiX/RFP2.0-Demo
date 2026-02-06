import { useState } from 'react';
import { HotelAdmission } from '@/types/admission';
import { AdmissionStatusBadge } from './AdmissionStatusBadge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  MapPin, 
  Star, 
  Phone, 
  AlertTriangle,
  ChevronRight,
  History
} from 'lucide-react';

interface HotelAdmissionTableProps {
  hotels: HotelAdmission[];
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  onViewDetail: (hotel: HotelAdmission) => void;
}

export function HotelAdmissionTable({ 
  hotels, 
  selectedIds, 
  onSelectionChange,
  onViewDetail
}: HotelAdmissionTableProps) {
  const allSelected = hotels.length > 0 && selectedIds.length === hotels.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < hotels.length;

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

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-12">
              <Checkbox 
                checked={allSelected}
                onCheckedChange={toggleAll}
                className={someSelected ? 'data-[state=checked]:bg-primary/50' : ''}
              />
            </TableHead>
            <TableHead>酒店信息</TableHead>
            <TableHead>位置</TableHead>
            <TableHead>签署主体</TableHead>
            <TableHead>联系人</TableHead>
            <TableHead>准入状态</TableHead>
            <TableHead>风险/问题</TableHead>
            <TableHead className="w-20"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {hotels.map((hotel) => (
            <TableRow 
              key={hotel.id}
              className={`hover:bg-muted/30 ${
                hotel.status === 'blocked' ? 'bg-red-50/50' : 
                hotel.status === 'risk' ? 'bg-amber-50/50' : ''
              }`}
            >
              <TableCell>
                <Checkbox 
                  checked={selectedIds.includes(hotel.id)}
                  onCheckedChange={() => toggleOne(hotel.id)}
                />
              </TableCell>
              <TableCell>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{hotel.hotelName}</span>
                      {hotel.lastYearCooperated && (
                        <Badge variant="outline" className="text-xs gap-1">
                          <History className="w-3 h-3" />
                          去年合作
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      {hotel.hotelGroup && <span>{hotel.hotelGroup}</span>}
                      <span className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {hotel.starRating}星
                      </span>
                      <span>{hotel.roomCount}间房</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1 text-sm">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  {hotel.city} · {hotel.district}
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  {hotel.signingEntityConfirmed ? (
                    <span className="text-foreground">{hotel.signingEntity}</span>
                  ) : (
                    <span className="text-destructive flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      未确认
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                {hotel.contactName ? (
                  <div className="text-sm">
                    <div>{hotel.contactName}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {hotel.contactPhone}
                    </div>
                  </div>
                ) : (
                  <span className="text-destructive text-sm flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    未填写
                  </span>
                )}
              </TableCell>
              <TableCell>
                <AdmissionStatusBadge status={hotel.status} />
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1 max-w-[200px]">
                  {hotel.status === 'blocked' && hotel.blockReason && (
                    <Badge variant="destructive" className="text-xs">
                      {hotel.blockReason}
                    </Badge>
                  )}
                  {hotel.riskTags?.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs text-amber-700 border-amber-200 bg-amber-50">
                      {tag}
                    </Badge>
                  ))}
                  {hotel.pendingItems?.map((item, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
                      缺{item}
                    </Badge>
                  ))}
                  {hotel.status === 'rejected' && (
                    <Badge variant="secondary" className="text-xs">
                      {hotel.rejectionReason}
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onViewDetail(hotel)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
