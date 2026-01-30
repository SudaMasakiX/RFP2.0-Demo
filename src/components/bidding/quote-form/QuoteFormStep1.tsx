import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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
  const paymentMethod = watch('payment.paymentMethod') || '';
  
  // Check if corporate payment is selected (requires payee info)
  const requiresPayeeInfo = paymentMethod === 'onsite-corporate';
  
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

  const handlePaymentMethodChange = (method: 'onsite-corporate' | 'vcc') => {
    setValue('payment.paymentMethod', method);
    // Clear payee info when switching to VCC
    if (method === 'vcc') {
      setValue('payment.payeeName', '');
      setValue('payment.bankName', '');
      setValue('payment.bankAccount', '');
    }
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div>
          <h2 className="text-lg font-semibold text-foreground">基础信息与服务承诺</h2>
          <p className="text-sm text-muted-foreground mt-1">请填写联系人信息、发票政策及结算方式</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">联系人信息</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fillCurrentUser}
            className="gap-1.5"
          >
            <UserCheck className="w-4 h-4" />
            导入当前账号
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm text-foreground font-medium">
              <User className="w-4 h-4 text-muted-foreground" />
              联系人姓名
            </Label>
            <Input
              {...form.register('contactName')}
              placeholder="请输入姓名"
              className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm text-foreground font-medium">
              <Phone className="w-4 h-4 text-muted-foreground" />
              联系电话
            </Label>
            <Input
              {...form.register('contactPhone')}
              placeholder="请输入电话"
              className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm text-foreground font-medium">
              <Mail className="w-4 h-4 text-muted-foreground" />
              电子邮箱
            </Label>
            <Input
              {...form.register('contactEmail')}
              placeholder="请输入邮箱"
              className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}
            />
          </div>
        </div>
      </div>

      {/* Service Promises */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-foreground">服务承诺</h3>
        <div className="grid grid-cols-1 gap-3">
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
      <div className="space-y-5">
        <h3 className="text-base font-semibold text-foreground">发票与入离政策</h3>
        <div className="grid grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="text-sm text-foreground font-medium">发票类型</Label>
            <Select
              value={watch('invoiceType')}
              onValueChange={(v: 'regular' | 'special') => setValue('invoiceType', v)}
            >
              <SelectTrigger className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}>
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
              <Label className="text-sm text-foreground font-medium">税点 (%)</Label>
              <Input
                {...form.register('taxRate')}
                placeholder="6"
                className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-sm text-foreground font-medium">最早入住时间</Label>
            <Select
              value={watch('earliestCheckIn')}
              onValueChange={(v) => setValue('earliestCheckIn', v)}
            >
              <SelectTrigger className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}>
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
            <Label className="text-sm text-foreground font-medium">最晚退房时间</Label>
            <Select
              value={watch('latestCheckOut')}
              onValueChange={(v) => setValue('latestCheckOut', v)}
            >
              <SelectTrigger className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}>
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
      <div className="space-y-5">
        <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          结算与收款
        </h3>
        
        {/* 结算方式 & 支付方式 */}
        <div className="grid grid-cols-1 gap-5">
          <div className="space-y-2">
            <Label className="text-sm text-foreground font-medium">结算方式</Label>
            <Select
              value={watch('payment.settlementMethod')}
              onValueChange={(v: 'per-order' | 'weekly' | 'biweekly' | 'monthly') => 
                setValue('payment.settlementMethod', v)
              }
            >
              <SelectTrigger className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}>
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
            <Label className="text-sm text-foreground font-medium">对公支付方式</Label>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(v: 'onsite-corporate' | 'vcc') => handlePaymentMethodChange(v)}
              className="flex items-center gap-6 h-11"
            >
              {PAYMENT_METHOD_OPTIONS.map((opt) => (
                <div key={opt.value} className="flex items-center gap-2">
                  <RadioGroupItem value={opt.value} id={`payment-${opt.value}`} className="h-5 w-5" />
                  <Label htmlFor={`payment-${opt.value}`} className="text-base font-normal cursor-pointer">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>

        {/* 收款信息 - 仅当选择对公付款时显示 */}
        {requiresPayeeInfo && (
          <div className="p-5 bg-muted/30 rounded-lg border border-border/50 space-y-5">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold text-foreground">收款账户信息</Label>
              <span className="text-sm text-muted-foreground">选择对公付款时必填</span>
            </div>
            
            {/* Payee Selector */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5 text-sm text-foreground font-medium">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                选择收款主体
              </Label>
              <Select onValueChange={handlePayeeSelect}>
                <SelectTrigger className={`h-11 text-base ${highlighted ? 'animate-pulse ring-2 ring-primary/50' : ''}`}>
                  <SelectValue placeholder="选择已有收款账户或新增..." />
                </SelectTrigger>
                <SelectContent>
                  {payeeAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      <div className="flex flex-col">
                        <span className="text-base">{account.payeeName}</span>
                        <span className="text-sm text-muted-foreground">{account.bankName}</span>
                      </div>
                    </SelectItem>
                  ))}
                  <SelectItem value="add-new">
                    <div className="flex items-center gap-2 text-primary text-base">
                      <Plus className="w-4 h-4" />
                      新增收款账户
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Display selected payee info */}
            {watch('payment.payeeName') && (
              <div className="grid grid-cols-1 gap-4 pt-4 border-t border-border/50">
                <div className="space-y-1.5">
                  <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" />
                    收款主体
                  </div>
                  <div className="text-base font-medium">{watch('payment.payeeName')}</div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" />
                    收款行
                  </div>
                  <div className="text-base font-medium">{watch('payment.bankName')}</div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4" />
                    收款账号
                  </div>
                  <div className="text-base font-medium font-mono">{watch('payment.bankAccount')}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Payee Dialog */}
      <Dialog open={showAddPayeeDialog} onOpenChange={setShowAddPayeeDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-lg">新增收款账户</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 py-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">收款主体</Label>
              <Input
                value={newPayee.payeeName}
                onChange={(e) => setNewPayee({ ...newPayee, payeeName: e.target.value })}
                placeholder="公司全称"
                className="h-11 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">收款行</Label>
              <Input
                value={newPayee.bankName}
                onChange={(e) => setNewPayee({ ...newPayee, bankName: e.target.value })}
                placeholder="开户银行名称"
                className="h-11 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">收款账号</Label>
              <Input
                value={newPayee.bankAccount}
                onChange={(e) => setNewPayee({ ...newPayee, bankAccount: e.target.value })}
                placeholder="银行账号"
                className="h-11 text-base"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddPayeeDialog(false)} className="h-10">取消</Button>
            <Button onClick={handleAddPayee} className="h-10">确认添加</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
