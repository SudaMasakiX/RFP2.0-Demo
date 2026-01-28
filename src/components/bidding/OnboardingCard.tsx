import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Building2, Package, CheckCircle } from 'lucide-react';
import type { OnboardingTask } from '@/types/bidding';

interface OnboardingCardProps {
  task: OnboardingTask;
  onConfirm: () => void;
}

export function OnboardingCard({ task, onConfirm }: OnboardingCardProps) {
  return (
    <div className="section-card group hover:border-warning/30 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20 font-medium">
            🟠 托管上架
          </Badge>
          {task.isNearby && (
            <Badge variant="outline" className="text-xs bg-muted text-muted-foreground">
              <MapPin className="w-3 h-3 mr-1" />
              {task.distance}
            </Badge>
          )}
        </div>
      </div>

      <div className="mb-3">
        <h3 className="font-semibold text-base">{task.projectName}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <Building2 className="w-3.5 h-3.5" />
          {task.enterpriseName}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          由 {task.tmcName} 代录
        </div>
      </div>

      {/* Onboarding Info */}
      <div className="bg-warning/5 border border-warning/20 rounded-lg p-3 mb-3 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1">
            <Package className="w-3.5 h-3.5" />
            待确认房型:
          </span>
          <span className="font-medium">{task.roomTypesCount} 个</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            生效方式:
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">默认生效</span>
            <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20 font-mono">
              剩余 {task.autoEffectHours}小时
            </Badge>
          </div>
        </div>
      </div>

      {task.lastUpdate && (
        <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5 mb-3">
          {task.lastUpdate}
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        <Button 
          size="sm" 
          className="flex-1 bg-warning hover:bg-warning/90 text-warning-foreground"
          onClick={onConfirm}
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          确认上架信息
        </Button>
      </div>
    </div>
  );
}
