import { cn } from '@/lib/utils';
import { 
  FileText, 
  MessageSquare, 
  PenTool, 
  AlertCircle, 
  Database, 
  ShieldAlert,
  ChevronRight,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type TodoType = 'quote' | 'negotiate' | 'sign' | 'data' | 'compliance' | 'complaint';

const todoConfig: Record<TodoType, { icon: React.ReactNode; color: string; bgColor: string }> = {
  quote: { 
    icon: <FileText className="w-4 h-4" />, 
    color: 'text-info',
    bgColor: 'bg-info/10'
  },
  negotiate: { 
    icon: <MessageSquare className="w-4 h-4" />, 
    color: 'text-warning',
    bgColor: 'bg-warning/10'
  },
  sign: { 
    icon: <PenTool className="w-4 h-4" />, 
    color: 'text-portal-accent',
    bgColor: 'bg-portal-accent/10'
  },
  data: { 
    icon: <Database className="w-4 h-4" />, 
    color: 'text-muted-foreground',
    bgColor: 'bg-muted'
  },
  compliance: { 
    icon: <ShieldAlert className="w-4 h-4" />, 
    color: 'text-destructive',
    bgColor: 'bg-destructive/10'
  },
  complaint: { 
    icon: <AlertCircle className="w-4 h-4" />, 
    color: 'text-destructive',
    bgColor: 'bg-destructive/10'
  },
};

interface TodoCardProps {
  type: TodoType;
  title: string;
  count: number;
  urgentCount?: number;
  deadline?: string;
  onClick?: () => void;
  compact?: boolean;
  className?: string;
}

export function TodoCard({
  type,
  title,
  count,
  urgentCount,
  deadline,
  onClick,
  compact = false,
  className,
}: TodoCardProps) {
  const config = todoConfig[type];

  if (compact) {
    return (
      <button
        onClick={onClick}
        className={cn(
          'flex items-center justify-between w-full p-3 rounded-lg border border-border/60 bg-card hover:bg-muted/50 transition-colors text-left',
          className
        )}
      >
        <div className="flex items-center gap-3">
          <div className={cn('p-1.5 rounded-lg', config.bgColor, config.color)}>
            {config.icon}
          </div>
          <div>
            <span className="text-sm font-medium">{title}</span>
            {deadline && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <Clock className="w-3 h-3" />
                {deadline}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{count}</span>
          {urgentCount && urgentCount > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-destructive/10 text-destructive text-xs font-medium">
              {urgentCount}紧急
            </span>
          )}
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </button>
    );
  }

  return (
    <div
      className={cn(
        'todo-card group cursor-pointer hover:border-primary/30 transition-all flex flex-col h-full min-h-[140px]',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className={cn('p-2 rounded-lg', config.bgColor, config.color)}>
          {config.icon}
        </div>
        {urgentCount && urgentCount > 0 && (
          <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium animate-pulse-soft">
            {urgentCount}紧急
          </span>
        )}
      </div>
      <div className="mt-3 flex-1">
        <div className="text-2xl font-bold">{count}</div>
        <div className="text-sm text-muted-foreground font-medium">{title}</div>
      </div>
      {deadline && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-3 pt-3 border-t border-border/50">
          <Clock className="w-3 h-3" />
          最近截止：{deadline}
        </div>
      )}
      <Button 
        size="sm" 
        variant="ghost" 
        className="w-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        立即处理
        <ChevronRight className="w-4 h-4 ml-1" />
      </Button>
    </div>
  );
}
