import { Button } from '@/components/ui/button';
import { List, Map } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ViewMode = 'list' | 'map';

interface ViewModeToggleProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function ViewModeToggle({ mode, onModeChange }: ViewModeToggleProps) {
  return (
    <div className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'h-7 px-3 gap-1.5 rounded-md text-xs font-medium transition-all',
          mode === 'list' && 'bg-background shadow-sm text-foreground',
          mode !== 'list' && 'text-muted-foreground hover:text-foreground'
        )}
        onClick={() => onModeChange('list')}
      >
        <List className="w-3.5 h-3.5" />
        列表
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'h-7 px-3 gap-1.5 rounded-md text-xs font-medium transition-all',
          mode === 'map' && 'bg-background shadow-sm text-foreground',
          mode !== 'map' && 'text-muted-foreground hover:text-foreground'
        )}
        onClick={() => onModeChange('map')}
      >
        <Map className="w-3.5 h-3.5" />
        地图
      </Button>
    </div>
  );
}
