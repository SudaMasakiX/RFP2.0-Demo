import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  FileText, 
  Users, 
  Calendar, 
  Clock, 
  Shield,
  Hotel,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SnapshotEntry {
  label: string;
  value: string;
  type?: 'text' | 'badge' | 'list' | 'table';
  items?: string[];
  tableData?: { label: string; value: string }[];
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

export interface SnapshotSection {
  title: string;
  icon: 'file' | 'users' | 'calendar' | 'shield' | 'hotel' | 'dollar' | 'alert' | 'check' | 'x';
  entries: SnapshotEntry[];
}

export interface AuditSnapshot {
  id: string;
  createdAt: string;
  operator: string;
  operatorIP?: string;
  previousSnapshotId?: string;
  sections: SnapshotSection[];
}

interface SnapshotDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  snapshot: AuditSnapshot | null;
  stageName: string;
}

const sectionIcons = {
  file: FileText,
  users: Users,
  calendar: Calendar,
  shield: Shield,
  hotel: Hotel,
  dollar: DollarSign,
  alert: AlertTriangle,
  check: CheckCircle2,
  x: XCircle,
  clock: Clock,
};

export function SnapshotDetailDialog({ open, onOpenChange, snapshot, stageName }: SnapshotDetailDialogProps) {
  if (!snapshot) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            {stageName} — 审计快照
          </DialogTitle>
        </DialogHeader>

        {/* Snapshot meta */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            快照ID: {snapshot.id}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {snapshot.createdAt}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {snapshot.operator}
          </span>
          {snapshot.operatorIP && (
            <span>IP: {snapshot.operatorIP}</span>
          )}
          {snapshot.previousSnapshotId && (
            <Badge variant="outline" className="text-xs">
              上一快照: {snapshot.previousSnapshotId}
            </Badge>
          )}
        </div>

        <ScrollArea className="max-h-[55vh] pr-4">
          <div className="space-y-5">
            {snapshot.sections.map((section, sIdx) => {
              const IconComp = sectionIcons[section.icon] || FileText;
              return (
                <div key={sIdx}>
                  <div className="flex items-center gap-2 mb-3">
                    <IconComp className="w-4 h-4 text-primary" />
                    <h4 className="font-semibold text-sm">{section.title}</h4>
                  </div>
                  <div className="space-y-2 pl-6">
                    {section.entries.map((entry, eIdx) => (
                      <div key={eIdx}>
                        {entry.type === 'list' && entry.items ? (
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">{entry.label}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {entry.items.map((item, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">{item}</Badge>
                              ))}
                            </div>
                          </div>
                        ) : entry.type === 'table' && entry.tableData ? (
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">{entry.label}</p>
                            <div className="border rounded-lg overflow-hidden">
                              {entry.tableData.map((row, rIdx) => (
                                <div key={rIdx} className={cn(
                                  'flex items-center justify-between px-3 py-2 text-xs',
                                  rIdx % 2 === 0 ? 'bg-muted/30' : ''
                                )}>
                                  <span className="text-muted-foreground">{row.label}</span>
                                  <span className="font-medium">{row.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : entry.type === 'badge' ? (
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{entry.label}</span>
                            <Badge variant={entry.badgeVariant || 'secondary'} className="text-xs">{entry.value}</Badge>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{entry.label}</span>
                            <span className="text-xs font-medium">{entry.value}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {sIdx < snapshot.sections.length - 1 && <Separator className="mt-4" />}
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
