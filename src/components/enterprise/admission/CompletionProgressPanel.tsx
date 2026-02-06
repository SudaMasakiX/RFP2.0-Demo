import { CompletionTask } from '@/types/admission';
import { CompletionStatusBadge } from './AdmissionStatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  AlertTriangle, 
  PhoneCall, 
  Building2,
  ChevronRight
} from 'lucide-react';

interface CompletionProgressPanelProps {
  tasks: CompletionTask[];
  onUrge: (taskId: string) => void;
  onEscalate: (taskId: string) => void;
}

const taskTypeLabels: Record<string, string> = {
  signing_entity: '签署主体',
  contact_info: '联系人信息',
  license: '营业执照',
  qualification: '资质文件',
  other: '其他资料',
};

export function CompletionProgressPanel({ tasks, onUrge, onEscalate }: CompletionProgressPanelProps) {
  const completedCount = tasks.filter(t => t.status === 'approved').length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;
  const urgentTasks = tasks.filter(t => t.remainingHours <= 24 && t.status !== 'approved');

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">资料补齐进度</CardTitle>
          <span className="text-sm text-muted-foreground">
            {completedCount}/{tasks.length} 已完成
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={progress} className="h-2" />
        
        {urgentTasks.length > 0 && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center gap-2 text-amber-700 text-sm font-medium mb-2">
              <AlertTriangle className="w-4 h-4" />
              {urgentTasks.length} 项即将超时
            </div>
            <p className="text-xs text-amber-600">
              请及时催办或升级人工介入，避免影响项目进度
            </p>
          </div>
        )}

        <div className="space-y-2">
          {tasks.slice(0, 5).map((task) => (
            <div 
              key={task.id}
              className="p-3 border rounded-lg hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{task.hotelName}</p>
                    <p className="text-xs text-muted-foreground">
                      {taskTypeLabels[task.taskType]}
                    </p>
                  </div>
                </div>
                <CompletionStatusBadge status={task.status} size="sm" />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {task.remainingHours > 0 ? (
                    <span className={task.remainingHours <= 24 ? 'text-amber-600 font-medium' : ''}>
                      剩余 {task.remainingHours}h
                    </span>
                  ) : (
                    <span className="text-destructive font-medium">已超时</span>
                  )}
                  <span>· {task.assignee}</span>
                </div>
                
                {task.status !== 'approved' && (
                  <div className="flex items-center gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 text-xs"
                      onClick={() => onUrge(task.id)}
                    >
                      催办
                    </Button>
                    {task.remainingHours <= 24 && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-7 text-xs gap-1"
                        onClick={() => onEscalate(task.id)}
                      >
                        <PhoneCall className="w-3 h-3" />
                        人工介入
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {tasks.length > 5 && (
          <Button variant="ghost" className="w-full text-sm">
            查看全部 {tasks.length} 项任务
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
