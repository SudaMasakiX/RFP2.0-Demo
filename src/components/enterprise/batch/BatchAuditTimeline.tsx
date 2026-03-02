import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  FileSearch,
  Milestone,
  Lock
} from 'lucide-react';
import { SnapshotDetailDialog, type AuditSnapshot } from './SnapshotDetailDialog';

export type AuditStageStatus = 'completed' | 'current' | 'upcoming' | 'terminated';

export interface AuditStage {
  id: string;
  name: string;
  description: string;
  auditQuestion: string;
  status: AuditStageStatus;
  completedAt?: string;
  operator?: string;
  snapshot?: AuditSnapshot;
}

interface BatchAuditTimelineProps {
  stages: AuditStage[];
  className?: string;
}

const statusIcon = (status: AuditStageStatus) => {
  switch (status) {
    case 'completed': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
    case 'current': return <Clock className="w-5 h-5 text-primary" />;
    case 'terminated': return <XCircle className="w-5 h-5 text-destructive" />;
    default: return <Milestone className="w-5 h-5 text-muted-foreground" />;
  }
};

const statusLabel = (status: AuditStageStatus) => {
  switch (status) {
    case 'completed': return '已完成';
    case 'current': return '进行中';
    case 'terminated': return '已终止';
    default: return '待开始';
  }
};

export function BatchAuditTimeline({ stages, className }: BatchAuditTimelineProps) {
  const [selectedSnapshot, setSelectedSnapshot] = useState<AuditSnapshot | null>(null);
  const [selectedStageName, setSelectedStageName] = useState('');

  const handleViewSnapshot = (stage: AuditStage) => {
    if (stage.snapshot) {
      setSelectedSnapshot(stage.snapshot);
      setSelectedStageName(stage.name);
    }
  };

  return (
    <>
      <div className={cn('space-y-0', className)}>
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex gap-4">
            {/* Timeline connector */}
            <div className="flex flex-col items-center">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0',
                stage.status === 'completed' && 'bg-emerald-50 border-emerald-200',
                stage.status === 'current' && 'bg-primary/10 border-primary',
                stage.status === 'terminated' && 'bg-destructive/10 border-destructive',
                stage.status === 'upcoming' && 'bg-muted border-border',
              )}>
                {statusIcon(stage.status)}
              </div>
              {index < stages.length - 1 && (
                <div className={cn(
                  'w-0.5 flex-1 min-h-[24px]',
                  stage.status === 'completed' ? 'bg-emerald-300' : 'bg-border'
                )} />
              )}
            </div>

            {/* Content */}
            <div className={cn(
              'flex-1 pb-6 group',
              index === stages.length - 1 && 'pb-0'
            )}>
              <div className={cn(
                'p-4 rounded-lg border transition-all',
                stage.status === 'completed' && 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-300',
                stage.status === 'current' && 'border-primary/30 bg-primary/5',
                stage.status === 'terminated' && 'border-destructive/30 bg-destructive/5',
                stage.status === 'upcoming' && 'border-border bg-muted/30',
                stage.snapshot && 'cursor-pointer hover:shadow-sm',
              )}
              onClick={() => stage.snapshot && handleViewSnapshot(stage)}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm">{stage.name}</h4>
                    <Badge variant="outline" className={cn(
                      'text-xs',
                      stage.status === 'completed' && 'text-emerald-600 border-emerald-200',
                      stage.status === 'current' && 'text-primary border-primary/30',
                      stage.status === 'terminated' && 'text-destructive border-destructive/30',
                    )}>
                      {statusLabel(stage.status)}
                    </Badge>
                  </div>
                  {stage.snapshot && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <FileSearch className="w-3 h-3" />
                      查看快照
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-2">{stage.description}</p>
                <p className="text-xs italic text-muted-foreground/70">"{stage.auditQuestion}"</p>

                {stage.completedAt && (
                  <div className="flex items-center gap-3 mt-2 pt-2 border-t border-border/50 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      {stage.completedAt}
                    </span>
                    {stage.operator && <span>操作人：{stage.operator}</span>}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <SnapshotDetailDialog
        open={!!selectedSnapshot}
        onOpenChange={(open) => !open && setSelectedSnapshot(null)}
        snapshot={selectedSnapshot}
        stageName={selectedStageName}
      />
    </>
  );
}
