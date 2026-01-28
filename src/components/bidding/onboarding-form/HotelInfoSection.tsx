import { Phone, Mail, Receipt, Building2, Landmark, CreditCard, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { OnboardingFormData } from './types';
import { SETTLEMENT_METHOD_LABELS, PAYMENT_METHOD_LABELS } from './types';

interface HotelInfoSectionProps {
  data: OnboardingFormData;
}

export function HotelInfoSection({ data }: HotelInfoSectionProps) {
  return (
    <div className="space-y-4">
      {/* 酒店基础信息 */}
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

      {/* 结算与收款信息 */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium flex items-center gap-2 text-foreground">
          <Wallet className="w-4 h-4 text-muted-foreground" />
          结算与收款
        </h4>
        
        <div className="p-4 bg-muted/20 rounded-lg border border-border/50 space-y-4">
          {/* 收款信息 */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                收款主体
              </div>
              <div className="text-sm font-medium">{data.payment.payeeName}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Landmark className="w-3 h-3" />
                收款行
              </div>
              <div className="text-sm font-medium">{data.payment.bankName}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <CreditCard className="w-3 h-3" />
                收款账号
              </div>
              <div className="text-sm font-medium font-mono">{data.payment.bankAccount}</div>
            </div>
          </div>

          {/* 结算方式 */}
          <div className="pt-3 border-t border-border/50">
            <div className="flex items-center gap-6">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">结算周期</div>
                <Badge variant="secondary" className="font-medium">
                  {SETTLEMENT_METHOD_LABELS[data.payment.settlementMethod]}
                </Badge>
              </div>
              
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">支付方式</div>
                <div className="flex items-center gap-1.5">
                  {data.payment.paymentMethods.map((method) => (
                    <Badge key={method} variant="outline" className="text-xs">
                      {PAYMENT_METHOD_LABELS[method]}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
