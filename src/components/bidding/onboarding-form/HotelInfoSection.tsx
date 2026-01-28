import { Phone, Mail, Receipt } from 'lucide-react';
import type { OnboardingFormData } from './types';

interface HotelInfoSectionProps {
  data: OnboardingFormData;
}

export function HotelInfoSection({ data }: HotelInfoSectionProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium flex items-center gap-2 text-foreground">
        <Phone className="w-4 h-4 text-muted-foreground" />
        酒店基础信息
      </h4>
      
      <div className="grid grid-cols-3 gap-4 p-4 bg-muted/20 rounded-lg border border-border/50">
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Phone className="w-3 h-3" />
            酒店电话
          </div>
          <div className="text-sm font-medium">{data.hotelPhone}</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Mail className="w-3 h-3" />
            确认单接收邮箱
          </div>
          <div className="text-sm font-medium">{data.confirmEmail}</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Receipt className="w-3 h-3" />
            发票类型
          </div>
          <div className="text-sm font-medium">{data.invoiceType}</div>
        </div>
      </div>
    </div>
  );
}
