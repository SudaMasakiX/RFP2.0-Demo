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
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <h3 className="font-semibold text-sm">日期与时段</h3>
        <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/30">
          免审区
        </Badge>
      </div>

      {/* Header Row */}
      <div className="grid grid-cols-[160px_1fr_1fr_auto] gap-3 py-2 text-xs font-medium text-muted-foreground border-b">
        <div>字段</div>
        <div>2025 协议条款</div>
        <div>2026 续约条款</div>
        <div className="w-28 text-right">变更状态</div>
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
                className="h-8 text-xs w-32"
              />
              <span className="text-muted-foreground">~</span>
              <Input
                type="date"
                value={season.new.to}
                onChange={(e) => onSeasonChange(season.id, 'to', e.target.value)}
                className="h-8 text-xs w-32"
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
          <div className="flex flex-wrap gap-1">
            {data.blackoutDates.old.map((date, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {date}
              </Badge>
            ))}
          </div>
        }
        newValue={
          <div className="flex flex-wrap gap-1 items-center">
            {data.blackoutDates.new.map((date, i) => (
              <div key={i} className="flex items-center gap-1">
                <Input
                  value={date}
                  onChange={(e) => onBlackoutChange(i, e.target.value)}
                  className="h-7 text-xs w-36"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => onBlackoutRemove(i)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 text-xs"
              onClick={onBlackoutAdd}
            >
              <Plus className="w-3 h-3 mr-1" />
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
