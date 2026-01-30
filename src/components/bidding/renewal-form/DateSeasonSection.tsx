import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ComparisonRow } from './ComparisonRow';
import { Calendar, Plus, X } from 'lucide-react';
import type { RenewalComparisonData, SeasonComparison } from './types';

interface DateSeasonSectionProps {
  data: RenewalComparisonData;
  onSeasonChange: (seasonId: string, field: 'from' | 'to', value: string) => void;
  onBlackoutAdd: () => void;
  onBlackoutRemove: (index: number) => void;
  onBlackoutChange: (index: number, value: string) => void;
}

export function DateSeasonSection({
  data,
  onSeasonChange,
  onBlackoutAdd,
  onBlackoutRemove,
  onBlackoutChange,
}: DateSeasonSectionProps) {
  const hasSeasonChange = (season: SeasonComparison) =>
    season.old.from !== season.new.from || season.old.to !== season.new.to;

  const hasBlackoutChange =
    data.blackoutDates.old.join(',') !== data.blackoutDates.new.join(',');

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-muted-foreground" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">日期与旺季配置</h2>
            <p className="text-sm text-muted-foreground mt-0.5">调整不适用日期与旺季定义</p>
          </div>
        </div>
        <Badge variant="outline" className="text-sm bg-success/10 text-success border-success/30">
          免审区
        </Badge>
      </div>

      {/* Header Row */}
      <div className="grid grid-cols-[160px_1fr_1fr_auto] gap-3 py-3 text-sm font-medium text-muted-foreground border-b">
        <div>字段</div>
        <div>2025 协议条款</div>
        <div>2026 续约条款</div>
        <div className="w-28 text-right">状态</div>
      </div>

      {/* Validity Period */}
      <ComparisonRow
        label="基础有效期"
        oldValue={`${data.validityPeriod.old.from} 至 ${data.validityPeriod.old.to}`}
        newValue={`${data.validityPeriod.new.from} 至 ${data.validityPeriod.new.to}`}
        changeType="none"
      />

      {/* Seasons */}
      {data.seasons.map((season) => (
        <ComparisonRow
          key={season.id}
          label={season.name}
          oldValue={`${season.old.from} ~ ${season.old.to}`}
          newValue={
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={season.new.from}
                onChange={(e) => onSeasonChange(season.id, 'from', e.target.value)}
                className="h-9 text-sm w-32 px-2"
              />
              <span className="text-muted-foreground text-sm">~</span>
              <Input
                type="date"
                value={season.new.to}
                onChange={(e) => onSeasonChange(season.id, 'to', e.target.value)}
                className="h-9 text-sm w-32 px-2"
              />
            </div>
          }
          changeType={hasSeasonChange(season) ? 'date-adjust' : 'none'}
          changeLabel={hasSeasonChange(season) ? '调整时间 (免审)' : undefined}
        />
      ))}

      {/* Blackout Dates */}
      <ComparisonRow
        label="不适用日期"
        oldValue={
          <div className="flex flex-wrap gap-1.5">
            {data.blackoutDates.old.map((date, i) => (
              <Badge key={i} variant="secondary" className="text-sm py-1">
                {date}
              </Badge>
            ))}
          </div>
        }
        newValue={
          <div className="flex flex-wrap gap-2 items-center">
            {data.blackoutDates.new.map((date, i) => (
              <div key={i} className="inline-flex items-center gap-1 bg-muted/30 rounded px-2 py-1">
                <Input
                  value={date}
                  onChange={(e) => onBlackoutChange(i, e.target.value)}
                  className="h-7 text-sm w-32 px-2 border-0 bg-transparent focus-visible:ring-0"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 hover:bg-destructive/10"
                  onClick={() => onBlackoutRemove(i)}
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 text-sm px-2 text-muted-foreground hover:text-foreground"
              onClick={onBlackoutAdd}
            >
              <Plus className="w-4 h-4 mr-1" />
              添加
            </Button>
          </div>
        }
        changeType={hasBlackoutChange ? 'date-adjust' : 'none'}
        changeLabel={hasBlackoutChange ? '调整排期 (免审)' : undefined}
      />
    </div>
  );
}
