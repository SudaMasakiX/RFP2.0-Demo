import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Clock, MapPin, Star, TrendingUp, TrendingDown, FileText, RefreshCw, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BiddingTask, RFPTask, RenewalTask, OnboardingTask } from '@/types/bidding';

const typeConfig = {
  rfp: { label: '新签招标', dotColor: 'bg-emerald-500' },
  renewal: { label: '协议续约', dotColor: 'bg-blue-500' },
  onboarding: { label: '托管上架', dotColor: 'bg-amber-500' },
};

const quoteStatusConfig = {
  pending: { label: '待报价', className: 'bg-warning/10 text-warning border-warning/20' },
  quoting: { label: '报价中', className: 'bg-info/10 text-info border-info/20' },
  quoted: { label: '已报价', className: 'bg-success/10 text-success border-success/20' },
  negotiating: { label: '议价中', className: 'bg-primary/10 text-primary border-primary/20' },
};

interface BiddingTaskTableProps {
  tasks: BiddingTask[];
  onRFPQuote: (task: RFPTask) => void;
  onRenewalConfirm: (task: RenewalTask) => void;
  onRenewalAdjust: (task: RenewalTask) => void;
  onOnboardingConfirm: (task: OnboardingTask) => void;
}

export function BiddingTaskTable({
  tasks,
  onRFPQuote,
  onRenewalConfirm,
  onRenewalAdjust,
  onOnboardingConfirm,
}: BiddingTaskTableProps) {
  const navigate = useNavigate();
  const renderTypeCell = (task: BiddingTask) => {
    const config = typeConfig[task.type];
    return (
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs bg-muted/60 text-foreground border-border font-medium">
          <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", config.dotColor)}></span>
          {config.label}
        </Badge>
        {task.isHighValue && (
          <Star className="w-3.5 h-3.5 text-amber-500" />
        )}
      </div>
    );
  };

  const renderStatusCell = (task: BiddingTask) => {
    if (task.type === 'rfp') {
      const status = quoteStatusConfig[task.quoteStatus];
      return (
        <span className={cn(
          'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
          status.className
        )}>
          {status.label}
        </span>
      );
    }
    if (task.type === 'renewal') {
      return (
        <div className="flex items-center gap-1 text-sm">
          {task.priceChange > 0 ? (
            <TrendingUp className="w-3.5 h-3.5 text-success" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-destructive" />
          )}
          <span className={task.priceChange > 0 ? 'text-success' : 'text-destructive'}>
            {task.priceChange > 0 ? '+' : ''}{task.priceChange}%
          </span>
        </div>
      );
    }
    if (task.type === 'onboarding') {
      return (
        <span className="text-xs text-muted-foreground">
          {task.roomTypesCount}个房型
        </span>
      );
    }
    return null;
  };

  const renderDeadlineCell = (task: BiddingTask) => {
    const isUrgent = task.daysLeft <= 7;
    
    if (task.type === 'renewal') {
      return (
        <div className={cn(
          "flex items-center gap-1 text-xs",
          isUrgent ? "text-destructive" : "text-muted-foreground"
        )}>
          <Clock className="w-3.5 h-3.5" />
          <span>协议{task.daysLeft}天后到期</span>
        </div>
      );
    }
    
    if (task.type === 'onboarding') {
      return (
        <div className="flex items-center gap-1 text-xs text-warning">
          <Clock className="w-3.5 h-3.5" />
          <span>{task.autoEffectHours}小时后自动生效</span>
        </div>
      );
    }
    
    return (
      <div className={cn(
        "flex items-center gap-1 text-xs",
        isUrgent ? "text-destructive" : "text-muted-foreground"
      )}>
        <Clock className="w-3.5 h-3.5" />
        <span>剩余{task.daysLeft}天</span>
      </div>
    );
  };

  const renderKeyMetric = (task: BiddingTask) => {
    if (task.type === 'rfp') {
      return (
        <span className="text-sm">
          预估 <span className="font-medium">{task.potentialNights}</span> 间夜
        </span>
      );
    }
    if (task.type === 'renewal') {
      return (
        <span className="text-sm">
          ¥{task.lastYearPrice} → ¥{task.suggestedPrice}
        </span>
      );
    }
    if (task.type === 'onboarding') {
      return (
        <span className="text-sm text-muted-foreground">
          {task.tmcName}
        </span>
      );
    }
    return null;
  };

  const renderActions = (task: BiddingTask) => {
    if (task.type === 'rfp') {
      if (task.quoteStatus === 'pending') {
        return (
          <Button size="sm" className="h-7 bg-info hover:bg-info/90 text-white" onClick={() => onRFPQuote(task)}>
            <FileText className="w-3.5 h-3.5 mr-1" />
            立即报价
          </Button>
        );
      }
      if (task.quoteStatus === 'quoting') {
        return (
          <Button size="sm" className="h-7 bg-info hover:bg-info/90 text-white" onClick={() => onRFPQuote(task)}>
            继续填写
          </Button>
        );
      }
      if (task.quoteStatus === 'quoted') {
        return (
          <Button size="sm" variant="outline" className="h-7">
            查看报价
          </Button>
        );
      }
      if (task.quoteStatus === 'negotiating') {
        return (
          <Button size="sm" className="h-7 bg-info hover:bg-info/90 text-white" onClick={() => onRFPQuote(task)}>
            进入议价
          </Button>
        );
      }
    }
    
    if (task.type === 'renewal') {
      return (
        <div className="flex items-center gap-1">
          <Button size="sm" className="h-7 bg-success hover:bg-success/90 text-white" onClick={() => onRenewalConfirm(task)}>
            <RefreshCw className="w-3.5 h-3.5 mr-1" />
            确认续约
          </Button>
          <Button size="sm" variant="outline" className="h-7" onClick={() => onRenewalAdjust(task)}>
            调价
          </Button>
        </div>
      );
    }
    
    if (task.type === 'onboarding') {
      return (
        <Button size="sm" className="h-7 bg-warning hover:bg-warning/90 text-white" onClick={() => onOnboardingConfirm(task)}>
          <CheckCircle className="w-3.5 h-3.5 mr-1" />
          确认信息
        </Button>
      );
    }
    
    return null;
  };

  return (
    <div className="section-card p-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[140px]">任务类型</TableHead>
            <TableHead>项目名称</TableHead>
            <TableHead>企业</TableHead>
            <TableHead className="w-[100px]">距离</TableHead>
            <TableHead className="w-[120px]">状态/指标</TableHead>
            <TableHead className="w-[140px]">关键数据</TableHead>
            <TableHead className="w-[140px]">截止时间</TableHead>
            <TableHead className="w-[160px] text-right">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id} className="group">
              <TableCell>{renderTypeCell(task)}</TableCell>
              <TableCell className="font-medium">{task.projectName}</TableCell>
              <TableCell className="text-muted-foreground">{task.enterpriseName}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  {task.distance}
                </div>
              </TableCell>
              <TableCell>{renderStatusCell(task)}</TableCell>
              <TableCell>{renderKeyMetric(task)}</TableCell>
              <TableCell>{renderDeadlineCell(task)}</TableCell>
              <TableCell className="text-right">{renderActions(task)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
