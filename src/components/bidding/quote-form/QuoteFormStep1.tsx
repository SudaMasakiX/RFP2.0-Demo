import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, Phone, Mail, UserCheck } from 'lucide-react';
import { ServicePromiseBadge } from './ServicePromiseBadge';
import type { QuoteFormData } from './types';
import { SERVICE_PROMISE_OPTIONS } from './types';

interface QuoteFormStep1Props {
  form: UseFormReturn<QuoteFormData>;
  highlighted: boolean;
}

export function QuoteFormStep1({ form, highlighted }: QuoteFormStep1Props) {
  const { watch, setValue } = form;
  const servicePromises = watch('servicePromises') || [];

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
    </div>
  );
}
