import { Phone, Mail, Receipt, Building2, Landmark, CreditCard, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { OnboardingFormData } from './types';
import { SETTLEMENT_METHOD_LABELS, PAYMENT_METHOD_LABELS } from './types';

interface HotelInfoSectionProps {
  data: OnboardingFormData;
}

export function HotelInfoSection({ data }: HotelInfoSectionProps) {
  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Phone className="w-5 h-5 text-muted-foreground" />
        <div>
          <h2 className="text-lg font-semibold text-foreground">酒店基础信息</h2>
          <p className="text-sm text-muted-foreground mt-0.5">联系方式与发票信息</p>
        </div>
      </div>

      {/* 酒店基础信息 */}
      <div className="space-y-4">
        <h4 className="text-base font-semibold flex items-center gap-2 text-foreground sr-only">
          <Phone className="w-5 h-5 text-muted-foreground" />
          酒店基础信息
        </h4>
        
        <div className="grid grid-cols-3 gap-6 p-5 bg-muted/20 rounded-lg border border-border/50">
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Phone className="w-4 h-4" />
              酒店电话
            </div>
            <div className="text-base font-semibold">{data.hotelPhone}</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              确认单接收邮箱
            </div>
            <div className="text-base font-semibold">{data.confirmEmail}</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Receipt className="w-4 h-4" />
              发票类型
            </div>
            <div className="text-base font-semibold">{data.invoiceType}</div>
          </div>
        </div>
      </div>

      {/* 结算与收款信息 */}
      <div className="space-y-4">
        <h4 className="text-base font-semibold flex items-center gap-2 text-foreground">
          <Wallet className="w-5 h-5 text-muted-foreground" />
          结算与收款
        </h4>
        
        <div className="p-5 bg-muted/20 rounded-lg border border-border/50 space-y-5">
          {/* 收款信息 */}
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Building2 className="w-4 h-4" />
                收款主体
              </div>
              <div className="text-base font-semibold">{data.payment.payeeName}</div>
            </div>

            <div className="space-y-2">
              <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Landmark className="w-4 h-4" />
                收款行
              </div>
              <div className="text-base font-semibold">{data.payment.bankName}</div>
            </div>

            <div className="space-y-2">
              <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" />
                收款账号
              </div>
              <div className="text-base font-semibold font-mono">{data.payment.bankAccount}</div>
            </div>
          </div>

          {/* 结算方式 */}
          <div className="pt-4 border-t border-border/50">
            <div className="flex items-center gap-8">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">结算周期</div>
                <Badge variant="secondary" className="font-semibold text-sm py-1 px-3">
                  {SETTLEMENT_METHOD_LABELS[data.payment.settlementMethod]}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">支付方式</div>
                <div className="flex items-center gap-2">
                  {data.payment.paymentMethods.map((method) => (
                    <Badge key={method} variant="outline" className="text-sm py-1 px-3">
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
