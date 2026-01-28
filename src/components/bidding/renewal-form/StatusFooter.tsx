import { Button } from '@/components/ui/button';
import { CheckCircle, AlertTriangle, Minus, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChangeDetectionResult } from './types';

interface StatusFooterProps {
  result: ChangeDetectionResult;
  onCancel: () => void;
  onSubmit: () => void;
}

export function StatusFooter({ result, onCancel, onSubmit }: StatusFooterProps) {
  const { status, priceChanges, benefitChanges, dateChanges } = result;

  const priceIncreases = priceChanges.filter((c) => c.diff > 0);
  const priceDecreases = priceChanges.filter((c) => c.diff < 0);
  const benefitDowngrades = benefitChanges.filter((c) => c.isDowngrade);
  const benefitUpgrades = benefitChanges.filter((c) => !c.isDowngrade);

  const hasChanges = priceChanges.length > 0 || benefitChanges.length > 0 || dateChanges.length > 0;

  const getStatusConfig = () => {
    switch (status) {
      case 'unchanged':
        return {
          borderClass: 'border-muted',
          bgClass: 'bg-muted/30',
          iconBgClass: 'bg-muted',
          iconClass: 'text-muted-foreground',
          icon: <Minus className="w-4 h-4" />,
          title: '协议条款维持不变',
          subtitle: '续约后协议内容与当前完全一致',
          buttonText: '确认续约',
          buttonVariant: 'default' as const,
        };
      case 'date-only':
        return {
          borderClass: 'border-success/40',
          bgClass: 'bg-success/5',
          iconBgClass: 'bg-success',
          iconClass: 'text-white',
          icon: <CheckCircle className="w-4 h-4" />,
          title: '无需企业审核',
          subtitle: '仅调整了适用日期，签署后立即生效',
          buttonText: '确认续约',
          buttonVariant: 'default' as const,
        };
      case 'audit-required':
        return {
          borderClass: 'border-warning/40',
          bgClass: 'bg-warning/5',
          iconBgClass: 'bg-warning',
          iconClass: 'text-white',
          icon: <AlertTriangle className="w-4 h-4" />,
          title: '需要企业审核',
          subtitle: '您调整了价格或权益，将生成变更申请单',
          buttonText: '提交变更申请',
          buttonVariant: 'default' as const,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="pt-4 border-t space-y-4">
      {/* Status Card */}
      <div className={cn('rounded-lg border p-4', config.borderClass, config.bgClass)}>
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className={cn('rounded-full p-2 shrink-0', config.iconBgClass, config.iconClass)}>
            {config.icon}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm">{config.title}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{config.subtitle}</div>

            {/* Change Details */}
            {hasChanges && (
              <div className="mt-3 space-y-1.5">
                {dateChanges.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                    <span className="text-muted-foreground">
                      日期调整: {dateChanges.map((c) => c.description).join('、')}
                    </span>
                  </div>
                )}
                {priceIncreases.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                    <span className="text-destructive font-medium">
                      价格上涨: {priceIncreases.map((c) => `${c.roomName} +¥${c.diff}`).join('、')}
                    </span>
                  </div>
                )}
                {priceDecreases.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                    <span className="text-success font-medium">
                      价格下调: {priceDecreases.map((c) => `${c.roomName} -¥${Math.abs(c.diff)}`).join('、')}
                    </span>
                  </div>
                )}
                {benefitDowngrades.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning shrink-0" />
                    <span className="text-warning font-medium">
                      权益调整:{' '}
                      {benefitDowngrades
                        .map((c) =>
                          c.field === 'lra' ? `${c.roomName} LRA取消` : `${c.roomName} ${c.oldValue}→${c.newValue}`
                        )
                        .join('、')}
                    </span>
                  </div>
                )}
                {benefitUpgrades.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                    <span className="text-success font-medium">
                      权益提升:{' '}
                      {benefitUpgrades
                        .map((c) =>
                          c.field === 'lra' ? `${c.roomName} 新增LRA` : `${c.roomName} ${c.oldValue}→${c.newValue}`
                        )
                        .join('、')}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          取消
        </Button>
        <Button
          variant={config.buttonVariant}
          onClick={onSubmit}
          className={cn(
            status === 'audit-required' && 'bg-warning hover:bg-warning/90 text-warning-foreground'
          )}
        >
          {config.buttonText}
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
