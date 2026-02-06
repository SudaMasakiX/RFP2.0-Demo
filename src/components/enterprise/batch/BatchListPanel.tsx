import { ProjectBatch } from '@/types/batch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  RefreshCw, 
  Upload, 
  Zap, 
  Calendar,
  Users,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface BatchListPanelProps {
  batches: ProjectBatch[];
  onViewBatch: (batch: ProjectBatch) => void;
  onCreateBatch: () => void;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: '草稿', className: 'bg-gray-100 text-gray-600' },
  'pending-validation': { label: '待校验', className: 'bg-blue-100 text-blue-700' },
  validated: { label: '已校验', className: 'bg-emerald-100 text-emerald-700' },
  'in-progress': { label: '进行中', className: 'bg-amber-100 text-amber-700' },
  completed: { label: '已完成', className: 'bg-emerald-100 text-emerald-700' },
  cancelled: { label: '已取消', className: 'bg-gray-100 text-gray-600' },
};

export function BatchListPanel({ batches, onViewBatch, onCreateBatch }: BatchListPanelProps) {
  if (batches.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium mb-2">暂无批次</h3>
            <p className="text-sm text-muted-foreground mb-4">
              创建续签或托管上架批次来管理酒店协议
            </p>
            <Button onClick={onCreateBatch}>
              新建批次
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">批次管理</CardTitle>
          <Button size="sm" onClick={onCreateBatch}>
            新建批次
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {batches.map((batch) => {
          const progress = batch.status === 'completed' ? 100 : 
                          batch.status === 'in-progress' ? 60 : 
                          batch.status === 'validated' ? 30 : 10;
          
          return (
            <div 
              key={batch.id}
              className="p-4 border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => onViewBatch(batch)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    batch.type === 'renewal' ? 'bg-blue-100' : 'bg-amber-100'
                  )}>
                    {batch.type === 'renewal' ? (
                      <RefreshCw className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Upload className="w-5 h-5 text-amber-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{batch.name}</span>
                      <Badge className={cn('text-xs', statusConfig[batch.status].className)}>
                        {statusConfig[batch.status].label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {batch.createdAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {batch.managerName || '未分配'}
                      </span>
                      <span>批次号: {batch.batchNumber}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>

              <div className="grid grid-cols-4 gap-3 mb-3">
                <div className="text-center p-2 bg-muted/50 rounded">
                  <p className="text-lg font-bold">{batch.hotelCount}</p>
                  <p className="text-xs text-muted-foreground">总酒店</p>
                </div>
                <div className="text-center p-2 bg-amber-50 rounded">
                  <p className="text-lg font-bold text-amber-600 flex items-center justify-center gap-1">
                    <Zap className="w-4 h-4" />
                    {batch.quickTrackCount}
                  </p>
                  <p className="text-xs text-muted-foreground">快速通道</p>
                </div>
                <div className="text-center p-2 bg-muted/50 rounded">
                  <p className="text-lg font-bold">{batch.standardTrackCount}</p>
                  <p className="text-xs text-muted-foreground">标准通道</p>
                </div>
                <div className="text-center p-2 bg-muted/50 rounded">
                  <p className="text-xs text-muted-foreground mb-1">清单版本</p>
                  <Badge variant="outline" className="text-xs">{batch.listVersion}</Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">批次进度</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-1.5" />
              </div>

              {batch.milestones.length > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <p className="text-xs text-muted-foreground mb-2">下一里程碑</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-sm">{batch.milestones[0].name}</span>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        'text-xs',
                        batch.milestones[0].status === 'overdue' && 'text-red-600 border-red-200'
                      )}
                    >
                      {batch.milestones[0].deadline}
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
