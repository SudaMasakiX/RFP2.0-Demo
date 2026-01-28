import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { User, Phone, Mail, UserCheck, Building2, Landmark, CreditCard, Wallet, Plus } from 'lucide-react';
import { ServicePromiseBadge } from './ServicePromiseBadge';
import type { QuoteFormData, PayeeAccount } from './types';
import { SERVICE_PROMISE_OPTIONS, SETTLEMENT_METHOD_OPTIONS, PAYMENT_METHOD_OPTIONS, MOCK_PAYEE_ACCOUNTS } from './types';

interface QuoteFormStep1Props {
  form: UseFormReturn<QuoteFormData>;
  highlighted: boolean;
}

export function QuoteFormStep1({ form, highlighted }: QuoteFormStep1Props) {
  const { watch, setValue } = form;
  const servicePromises = watch('servicePromises') || [];
  const paymentMethods = watch('payment.paymentMethods') || [];
  
  // Check if corporate payment is selected (requires payee info)
  const requiresPayeeInfo = paymentMethods.includes('onsite-corporate');
  
  // Payee accounts state (with add new capability)
  const [payeeAccounts, setPayeeAccounts] = useState<PayeeAccount[]>([...MOCK_PAYEE_ACCOUNTS]);
  const [showAddPayeeDialog, setShowAddPayeeDialog] = useState(false);
  const [newPayee, setNewPayee] = useState({ payeeName: '', bankName: '', bankAccount: '' });

  const togglePromise = (id: string) => {
    const current = servicePromises;
    if (current.includes(id)) {
      setValue(
        'servicePromises',
        current.filter((p) => p !== id)
      );
    } else {
      setValue('servicePromises', [...current, id]);
    }
  };

  const fillCurrentUser = () => {
    setValue('contactName', '当前登录用户');
    setValue('contactPhone', '13800138000');
    setValue('contactEmail', 'user@hotel.com');
  };

  const handlePayeeSelect = (payeeId: string) => {
    if (payeeId === 'add-new') {
      setShowAddPayeeDialog(true);
      return;
    }
    const account = payeeAccounts.find(a => a.id === payeeId);
    if (account) {
      setValue('payment.payeeName', account.payeeName);
      setValue('payment.bankName', account.bankName);
      setValue('payment.bankAccount', account.bankAccount);
    }
  };

  const handleAddPayee = () => {
    if (newPayee.payeeName && newPayee.bankName && newPayee.bankAccount) {
      const newId = String(payeeAccounts.length + 1);
      const newAccount = { id: newId, ...newPayee };
      setPayeeAccounts([...payeeAccounts, newAccount]);
      setValue('payment.payeeName', newPayee.payeeName);
      setValue('payment.bankName', newPayee.bankName);
      setValue('payment.bankAccount', newPayee.bankAccount);
      setNewPayee({ payeeName: '', bankName: '', bankAccount: '' });
      setShowAddPayeeDialog(false);
    }
  };

  const handlePaymentMethodChange = (method: 'onsite-corporate' | 'vcc', checked: boolean) => {
    const currentMethods = [...paymentMethods];
    if (checked) {
      setValue('payment.paymentMethods', [...currentMethods, method]);
    } else {
      setValue('payment.paymentMethods', currentMethods.filter(m => m !== method));
      // Clear payee info when unchecking corporate payment
      if (method === 'onsite-corporate') {
        setValue('payment.payeeName', '');
        setValue('payment.bankName', '');
        setValue('payment.bankAccount', '');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Contact Information */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">联系人信息</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fillCurrentUser}
            className="gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5" />
            导入当前账号
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-muted-foreground">
              <User className="w-3.5 h-3.5" />
              联系人姓名
            </Label>
            <Input
              {...form.register('contactName')}
              placeholder="请输入姓名"
              className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-muted-foreground">
              <Phone className="w-3.5 h-3.5" />
              联系电话
            </Label>
            <Input
              {...form.register('contactPhone')}
              placeholder="请输入电话"
              className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-muted-foreground">
              <Mail className="w-3.5 h-3.5" />
              电子邮箱
            </Label>
            <Input
              {...form.register('contactEmail')}
              placeholder="请输入邮箱"
              className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}
            />
          </div>
        </div>
      </div>

      {/* Service Promises */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">服务承诺</h3>
        <div className="grid grid-cols-2 gap-3">
          {SERVICE_PROMISE_OPTIONS.map((option) => (
            <ServicePromiseBadge
              key={option.id}
              id={option.id}
              label={option.label}
              icon={option.icon}
              selected={servicePromises.includes(option.id)}
              onToggle={() => togglePromise(option.id)}
              highlighted={highlighted}
            />
          ))}
        </div>
      </div>

      {/* Invoice & Check-in Policy */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground">发票与入离政策</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label className="text-muted-foreground">发票类型</Label>
            <Select
              value={watch('invoiceType')}
              onValueChange={(v: 'regular' | 'special') => setValue('invoiceType', v)}
            >
              <SelectTrigger className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}>
                <SelectValue placeholder="选择发票类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="regular">增值税普通发票</SelectItem>
                <SelectItem value="special">增值税专用发票</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {watch('invoiceType') === 'special' && (
            <div className="space-y-2">
              <Label className="text-muted-foreground">税点 (%)</Label>
              <Input
                {...form.register('taxRate')}
                placeholder="6"
                className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-muted-foreground">最早入住时间</Label>
            <Select
              value={watch('earliestCheckIn')}
              onValueChange={(v) => setValue('earliestCheckIn', v)}
            >
              <SelectTrigger className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}>
                <SelectValue placeholder="选择时间" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="12:00">12:00</SelectItem>
                <SelectItem value="13:00">13:00</SelectItem>
                <SelectItem value="14:00">14:00</SelectItem>
                <SelectItem value="15:00">15:00</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground">最晚退房时间</Label>
            <Select
              value={watch('latestCheckOut')}
              onValueChange={(v) => setValue('latestCheckOut', v)}
            >
              <SelectTrigger className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}>
                <SelectValue placeholder="选择时间" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="11:00">11:00</SelectItem>
                <SelectItem value="12:00">12:00</SelectItem>
                <SelectItem value="13:00">13:00</SelectItem>
                <SelectItem value="14:00">14:00</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* 结算与收款信息 */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Wallet className="w-4 h-4" />
          结算与收款
        </h3>
        
        {/* 结算方式 & 支付方式 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-muted-foreground">结算方式</Label>
            <Select
              value={watch('payment.settlementMethod')}
              onValueChange={(v: 'per-order' | 'weekly' | 'biweekly' | 'monthly') => 
                setValue('payment.settlementMethod', v)
              }
            >
              <SelectTrigger className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}>
                <SelectValue placeholder="选择结算方式" />
              </SelectTrigger>
              <SelectContent>
                {SETTLEMENT_METHOD_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label className="text-muted-foreground">支付方式 (可多选)</Label>
            <div className="flex items-center gap-4 h-10">
              {PAYMENT_METHOD_OPTIONS.map((opt) => {
                const isChecked = paymentMethods.includes(opt.value);
                return (
                  <div key={opt.value} className="flex items-center gap-2">
                    <Checkbox
                      id={`payment-${opt.value}`}
                      checked={isChecked}
                      onCheckedChange={(checked) => handlePaymentMethodChange(opt.value, !!checked)}
                    />
                    <Label htmlFor={`payment-${opt.value}`} className="text-sm font-normal cursor-pointer">
                      {opt.label}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 收款信息 - 仅当选择对公付款时显示 */}
        {requiresPayeeInfo && (
          <div className="p-4 bg-muted/30 rounded-lg border border-border/50 space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-foreground">收款账户信息</Label>
              <span className="text-xs text-muted-foreground">选择对公付款时必填</span>
            </div>
            
            {/* Payee Selector */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5 text-muted-foreground">
                <Building2 className="w-3.5 h-3.5" />
                选择收款主体
              </Label>
              <Select onValueChange={handlePayeeSelect}>
                <SelectTrigger className={highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}>
                  <SelectValue placeholder="选择已有收款账户或新增..." />
                </SelectTrigger>
                <SelectContent>
                  {payeeAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      <div className="flex flex-col">
                        <span>{account.payeeName}</span>
                        <span className="text-xs text-muted-foreground">{account.bankName}</span>
                      </div>
                    </SelectItem>
                  ))}
                  <SelectItem value="add-new">
                    <div className="flex items-center gap-2 text-primary">
                      <Plus className="w-3.5 h-3.5" />
                      新增收款账户
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Display selected payee info */}
            {watch('payment.payeeName') && (
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border/50">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    收款主体
                  </div>
                  <div className="text-sm font-medium">{watch('payment.payeeName')}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Landmark className="w-3 h-3" />
                    收款行
                  </div>
                  <div className="text-sm font-medium">{watch('payment.bankName')}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <CreditCard className="w-3 h-3" />
                    收款账号
                  </div>
                  <div className="text-sm font-medium font-mono">{watch('payment.bankAccount')}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Payee Dialog */}
      <Dialog open={showAddPayeeDialog} onOpenChange={setShowAddPayeeDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>新增收款账户</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>收款主体</Label>
              <Input
                value={newPayee.payeeName}
                onChange={(e) => setNewPayee({ ...newPayee, payeeName: e.target.value })}
                placeholder="公司全称"
              />
            </div>
            <div className="space-y-2">
              <Label>收款行</Label>
              <Input
                value={newPayee.bankName}
                onChange={(e) => setNewPayee({ ...newPayee, bankName: e.target.value })}
                placeholder="开户银行名称"
              />
            </div>
            <div className="space-y-2">
              <Label>收款账号</Label>
              <Input
                value={newPayee.bankAccount}
                onChange={(e) => setNewPayee({ ...newPayee, bankAccount: e.target.value })}
                placeholder="银行账号"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddPayeeDialog(false)}>取消</Button>
            <Button onClick={handleAddPayee}>确认添加</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
