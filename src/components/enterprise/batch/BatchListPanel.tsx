import { useState } from 'react';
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
  ChevronDown,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BatchAuditTimeline, type AuditStage } from './BatchAuditTimeline';
import type { AuditSnapshot } from './SnapshotDetailDialog';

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

// Mock snapshots
const mockProjectInitSnapshot: AuditSnapshot = {
  id: 'SNAP-2026-INIT',
  createdAt: '2025-01-15 10:30:00',
  operator: '张三',
  operatorIP: '192.168.1.100',
  sections: [
    {
      title: '候选酒店名单',
      icon: 'hotel',
      entries: [
        { label: '候选酒店数量', value: '45 家' },
        { label: '覆盖城市', value: '12 个' },
        { label: '酒店清单版本', value: 'v1.2', type: 'badge' },
        { label: '入选酒店', type: 'list', value: '', items: ['北京国贸大酒店', '上海浦东丽思卡尔顿', '深圳福田希尔顿', '广州天河万怡酒店', '...等45家'] },
      ],
    },
    {
      title: '评选规则',
      icon: 'shield',
      entries: [
        { label: '评分权重', type: 'table', value: '', tableData: [
          { label: '价格竞争力', value: '40%' },
          { label: '服务质量', value: '30%' },
          { label: '设施条件', value: '20%' },
          { label: '历史合作', value: '10%' },
        ]},
        { label: '红线规则', type: 'list', value: '', items: ['必须含早餐', 'LRA保障', '24h免费取消'] },
      ],
    },
    {
      title: '时间安排',
      icon: 'calendar',
      entries: [
        { label: '项目周期', value: '2025-01-15 ~ 2025-12-31' },
        { label: '报价截止', value: '2025-03-15' },
        { label: '签约截止', value: '2025-06-30' },
      ],
    },
  ],
};

const mockBidConfirmSnapshot: AuditSnapshot = {
  id: 'SNAP-2026-BID',
  createdAt: '2025-03-20 14:00:00',
  operator: '张三',
  operatorIP: '192.168.1.100',
  previousSnapshotId: 'SNAP-2026-INIT',
  sections: [
    {
      title: '最终中标名单',
      icon: 'check',
      entries: [
        { label: '中标酒店数', value: '38 家' },
        { label: '淘汰酒店数', value: '7 家' },
        { label: '中标酒店', type: 'list', value: '', items: ['北京国贸大酒店', '上海浦东丽思卡尔顿', '广州天河万怡酒店', '...等38家'] },
      ],
    },
    {
      title: '报价汇总',
      icon: 'dollar',
      entries: [
        { label: '平均协议价', value: '¥680 / 晚' },
        { label: '最低报价', value: '¥420 / 晚' },
        { label: '最高报价', value: '¥1,280 / 晚' },
      ],
    },
    {
      title: '议价过程记录',
      icon: 'file',
      entries: [
        { label: '议价轮次', value: '3 轮' },
        { label: '平均降幅', value: '12.5%' },
      ],
    },
  ],
};

function getAuditStages(batchStatus: string): AuditStage[] {
  const isCompleted = batchStatus === 'completed';
  const isInProgress = batchStatus === 'in-progress';
  return [
    {
      id: 'project-init',
      name: '立项确认',
      description: '候选酒店名单、评选规则、时间安排',
      auditQuestion: '当时定的评选标准是什么？候选范围有哪些？',
      status: 'completed',
      completedAt: '2025-01-15 10:30',
      operator: '张三',
      snapshot: mockProjectInitSnapshot,
    },
    {
      id: 'bid-confirm',
      name: '定标确认',
      description: '最终中标名单、各家报价、议价过程记录',
      auditQuestion: '为什么选了这家？价格谈判过程是怎样的？',
      status: isInProgress ? 'current' : isCompleted ? 'completed' : 'upcoming',
      completedAt: isCompleted ? '2025-03-20 14:00' : undefined,
      operator: isCompleted ? '张三' : undefined,
      snapshot: isCompleted || isInProgress ? mockBidConfirmSnapshot : undefined,
    },
    {
      id: 'signing',
      name: '签约完成',
      description: '合同内容、签署双方、签署时间',
      auditQuestion: '合同是谁签的？签的什么版本？',
      status: isCompleted ? 'completed' : 'upcoming',
    },
    {
      id: 'go-live',
      name: '上架生效',
      description: '验收报告、上线配置、生效时间',
      auditQuestion: '酒店什么时候正式上线？验收通过了吗？',
      status: 'upcoming',
    },
    {
      id: 'termination',
      name: '项目终止',
      description: '终止原因、操作人、已通知的酒店记录',
      auditQuestion: '为什么终止了？酒店都通知到了吗？',
      status: 'upcoming',
    },
  ];
}

export function BatchListPanel({ batches, onViewBatch, onCreateBatch }: BatchListPanelProps) {
  const [expandedBatchId, setExpandedBatchId] = useState<string | null>(null);

  const toggleExpand = (batchId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedBatchId(prev => prev === batchId ? null : batchId);
  };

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
          const isExpanded = expandedBatchId === batch.id;
          const stages = getAuditStages(batch.status);
          
          return (
            <div 
              key={batch.id}
              className="border rounded-lg transition-colors"
            >
              {/* Batch card header - click to navigate */}
              <div 
                className="p-4 hover:border-primary/50 cursor-pointer"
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

              {/* Expand toggle for audit timeline */}
              <div 
                className="flex items-center justify-center gap-1 px-4 py-2 border-t bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors text-xs text-muted-foreground"
                onClick={(e) => toggleExpand(batch.id, e)}
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
                <span>{isExpanded ? '收起审计快照' : '查看审计快照'}</span>
              </div>

              {/* Expandable audit timeline */}
              {isExpanded && (
                <div className="px-4 py-4 border-t bg-muted/10">
                  <BatchAuditTimeline stages={stages} />
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
