import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Building2, Package, CheckCircle, Calendar, FileCheck } from 'lucide-react';
import type { OnboardingTask } from '@/types/bidding';

interface OnboardingCardProps {
  task: OnboardingTask;
  onConfirm: () => void;
}

export function OnboardingCard({ task, onConfirm }: OnboardingCardProps) {
  return (
    <div className="section-card group hover:border-primary/20 transition-all flex flex-col h-full">
      {/* Header Tags */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-muted/60 text-foreground border-border font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>
            托管上架
          </Badge>
        </div>
        <Badge variant="outline" className="text-xs bg-muted/60 text-muted-foreground border-border font-mono shrink-0">
          <Clock className="w-3 h-3 mr-1" />
          {task.autoEffectHours}h 自动生效
        </Badge>
      </div>

      {/* Main Content - Flex Grow */}
      <div className="flex-1 space-y-3">
        {/* Project & Enterprise */}
        <div>
          <h3 className="font-semibold text-base line-clamp-1">{task.projectName}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="line-clamp-1">{task.enterpriseName}</span>
          </div>
        </div>

        {/* Onboarding Info */}
        <div className="bg-muted/30 border border-border rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Package className="w-3.5 h-3.5" />
              待确认房型:
            </span>
            <span className="font-medium">{task.roomTypesCount} 个</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5" />
              代录方:
            </span>
            <span className="font-medium">{task.tmcName}</span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium text-foreground">{task.distance}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>协议期 <span className="font-medium text-foreground">1年</span></span>
          </div>
        </div>

        {/* Last Update */}
        {task.lastUpdate && (
          <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 line-clamp-1">
            {task.lastUpdate}
          </div>
        )}
      </div>

      {/* Fixed Action Footer */}
      <div className="flex items-center gap-2 pt-3 mt-3 border-t border-border/50">
        <Button 
          size="sm" 
          className="flex-1 h-9 bg-info hover:bg-info/90 text-white"
          onClick={onConfirm}
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          确认上架信息
        </Button>
        <Button size="sm" variant="ghost" className="h-9 px-3">
          详情
        </Button>
      </div>
    </div>
  );
}
