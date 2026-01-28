import { cn } from '@/lib/utils';
import { Map, List, ZoomIn, ZoomOut, Locate, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface MapPlaceholderProps {
  title?: string;
  showViewToggle?: boolean;
  showLegend?: boolean;
  legendItems?: { color: string; label: string }[];
  actions?: { label: string; onClick: () => void }[];
  className?: string;
  height?: string;
}

export function MapPlaceholder({
  title,
  showViewToggle = true,
  showLegend = true,
  legendItems = [
    { color: 'bg-success', label: '已覆盖' },
    { color: 'bg-warning', label: '部分覆盖' },
    { color: 'bg-destructive', label: '未覆盖' },
  ],
  actions,
  className,
  height = 'h-[320px]',
}: MapPlaceholderProps) {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  return (
    <div className={cn('rounded-xl border border-border bg-card overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">{title || '覆盖地图'}</span>
        </div>
        {showViewToggle && (
          <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
            <button
              onClick={() => setViewMode('map')}
              className={cn(
                'p-1.5 rounded-md transition-colors',
                viewMode === 'map' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
              )}
            >
              <Map className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'p-1.5 rounded-md transition-colors',
                viewMode === 'list' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Map Area */}
      <div className={cn('relative bg-muted/30', height)}>
        {/* Mock map grid */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-px opacity-20">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="bg-border" />
          ))}
        </div>

        {/* Mock POI markers */}
        <div className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-primary animate-pulse-soft" />
        <div className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-success" />
        <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-warning" />
        <div className="absolute bottom-1/3 left-1/4 w-4 h-4 rounded-full bg-destructive/70" />
        <div className="absolute bottom-1/4 right-1/3 w-3 h-3 rounded-full bg-primary/60" />

        {/* Circle overlays for coverage */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-dashed border-primary/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-dashed border-primary/20" />

        {/* Map controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1">
          <button className="p-2 bg-card rounded-lg border border-border shadow-sm hover:bg-muted transition-colors">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button className="p-2 bg-card rounded-lg border border-border shadow-sm hover:bg-muted transition-colors">
            <ZoomOut className="w-4 h-4" />
          </button>
          <button className="p-2 bg-card rounded-lg border border-border shadow-sm hover:bg-muted transition-colors">
            <Locate className="w-4 h-4" />
          </button>
          <button className="p-2 bg-card rounded-lg border border-border shadow-sm hover:bg-muted transition-colors">
            <Layers className="w-4 h-4" />
          </button>
        </div>

        {/* Circle labels */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="px-2 py-1 rounded bg-card/80 backdrop-blur-sm text-xs font-medium border border-border/50">
            3km
          </span>
          <span className="px-2 py-1 rounded bg-card/80 backdrop-blur-sm text-xs font-medium border border-border/50">
            5km
          </span>
        </div>
      </div>

      {/* Footer with legend and actions */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border/50 bg-muted/30">
        {showLegend && (
          <div className="flex items-center gap-4">
            {legendItems.map((item, index) => (
              <div key={index} className="flex items-center gap-1.5">
                <div className={cn('w-2.5 h-2.5 rounded-full', item.color)} />
                <span className="text-xs text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        )}
        {actions && (
          <div className="flex items-center gap-2">
            {actions.map((action, index) => (
              <Button key={index} size="sm" variant="outline" onClick={action.onClick}>
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
