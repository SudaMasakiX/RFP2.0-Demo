import { Button } from '@/components/ui/button';
import { CheckCircle, AlertTriangle, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChangeStatus, ChangeDetectionResult } from './types';

interface StatusFooterProps {
  result: ChangeDetectionResult;
  onCancel: () => void;
  onSubmit: () => void;
}

export function StatusFooter({ result, onCancel, onSubmit }: StatusFooterProps) {
  const { status, priceChanges, benefitChanges, dateChanges } = result;

  const getStatusConfig = () => {
    switch (status) {
      case 'unchanged':
        return {
          bgClass: 'bg-muted/50',
          textClass: 'text-muted-foreground',
          icon: <Minus className="w-4 h-4" />,
          message: '协议条款维持不变',
          buttonText: '确认续约',
          buttonClass: 'bg-info hover:bg-info/90',
        };
      case 'date-only':
        return {
          bgClass: 'bg-success/10',
          textClass: 'text-success',
          icon: <CheckCircle className="w-4 h-4" />,
          message: '仅调整了适用日期，无需企业审核，签署后立即生效',
          buttonText: '确认续约 (自动生效)',
          buttonClass: 'bg-success hover:bg-success/90',
        };
      case 'audit-required':
        return {
          bgClass: 'bg-warning/10',
          textClass: 'text-warning',
          icon: <AlertTriangle className="w-4 h-4" />,
          message: '您调整了价格或权益，将生成【变更申请单】发送给企业审核',
          buttonText: '提交变更申请 (需企业审核)',
          buttonClass: 'bg-warning hover:bg-warning/90 text-warning-foreground',
        };
    }
  };

  const config = getStatusConfig();

  const priceIncreases = priceChanges.filter((c) => c.diff > 0);
  const benefitDowngrades = benefitChanges.filter((c) => c.isDowngrade);

  return (
    <div className="space-y-3 pt-4 border-t">
      {/* Status Bar */}
      <div className={cn('rounded-lg px-4 py-3', config.bgClass)}>
        <div className={cn('flex items-center gap-2', config.textClass)}>
          {config.icon}
          <span className="font-medium text-sm">{config.message}</span>
        </div>

        {/* Change Summary */}
        {status !== 'unchanged' && (
          <div className="mt-2 text-xs text-muted-foreground space-y-1">
            {dateChanges.length > 0 && (
              <div>
                🟢 日期调整: {dateChanges.map((c) => c.description).join(', ')}
              </div>
            )}
            {priceIncreases.length > 0 && (
              <div className="text-destructive">
                🔺 价格上涨: {priceIncreases.map((c) => `${c.roomName} +¥${c.diff}`).join(', ')}
              </div>
            )}
            {benefitDowngrades.length > 0 && (
              <div className="text-warning">
                🔻 权益变更:{' '}
                {benefitDowngrades
                  .map((c) => `${c.roomName} ${c.field === 'lra' ? 'LRA取消' : `${c.oldValue}→${c.newValue}`}`)
                  .join(', ')}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          取消
        </Button>
        <Button className={config.buttonClass} onClick={onSubmit}>
          {config.icon}
          <span className="ml-1">{config.buttonText}</span>
        </Button>
      </div>
    </div>
  );
}
