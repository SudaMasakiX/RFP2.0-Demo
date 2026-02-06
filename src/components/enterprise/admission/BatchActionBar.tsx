import { Button } from '@/components/ui/button';
import { 
  CheckCircle2, 
  XCircle, 
  FileQuestion, 
  X 
} from 'lucide-react';

interface BatchActionBarProps {
  selectedCount: number;
  selectedStatuses: string[];
  onClear: () => void;
  onPassthrough: () => void;
  onRemove: () => void;
  onRequestApproval: () => void;
}

export function BatchActionBar({ 
  selectedCount, 
  selectedStatuses,
  onClear,
  onPassthrough,
  onRemove,
  onRequestApproval
}: BatchActionBarProps) {
  if (selectedCount === 0) return null;

  const hasBlockedOrRisk = selectedStatuses.some(s => s === 'blocked' || s === 'risk');
  
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-background border rounded-lg shadow-lg px-6 py-4 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">已选择</span>
          <span className="text-lg font-bold text-primary">{selectedCount}</span>
          <span className="text-sm text-muted-foreground">家酒店</span>
        </div>
        
        <div className="h-6 w-px bg-border" />
        
        <div className="flex items-center gap-2">
          {hasBlockedOrRisk && (
            <>
              <Button 
                variant="default" 
                size="sm"
                onClick={onPassthrough}
                className="gap-1"
              >
                <CheckCircle2 className="w-4 h-4" />
                放行
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={onRequestApproval}
                className="gap-1"
              >
                <FileQuestion className="w-4 h-4" />
                申请特批
              </Button>
            </>
          )}
          <Button 
            variant="destructive" 
            size="sm"
            onClick={onRemove}
            className="gap-1"
          >
            <XCircle className="w-4 h-4" />
            剔除
          </Button>
        </div>
        
        <div className="h-6 w-px bg-border" />
        
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onClear}
          className="gap-1"
        >
          <X className="w-4 h-4" />
          取消选择
        </Button>
      </div>
    </div>
  );
}
