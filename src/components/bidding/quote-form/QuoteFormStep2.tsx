import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { CalendarOff, Sun, Plus, Trash2, CalendarIcon } from 'lucide-react';
import type { QuoteFormData, DateRange, Season } from './types';

interface QuoteFormStep2Props {
  form: UseFormReturn<QuoteFormData>;
  highlighted: boolean;
}

export function QuoteFormStep2({ form, highlighted }: QuoteFormStep2Props) {
  const { watch, setValue } = form;
  const blackoutDates = watch('blackoutDates') || [];
  const seasons = watch('seasons') || [];

  const [newBlackout, setNewBlackout] = useState<{ from?: Date; to?: Date }>({});
  const [newSeason, setNewSeason] = useState<{ from?: Date; to?: Date; name: string }>({
    name: '',
  });

  const addBlackout = () => {
    if (newBlackout.from && newBlackout.to) {
      const blackout: DateRange = {
        id: Date.now().toString(),
        name: `不适用期 ${blackoutDates.length + 1}`,
        from: newBlackout.from,
        to: newBlackout.to,
      };
      setValue('blackoutDates', [...blackoutDates, blackout]);
      setNewBlackout({});
    }
  };

  const removeBlackout = (id: string) => {
    setValue(
      'blackoutDates',
      blackoutDates.filter((b) => b.id !== id)
    );
  };

  const addSeason = () => {
    if (newSeason.from && newSeason.to && newSeason.name) {
      const season: Season = {
        id: Date.now().toString(),
        name: newSeason.name,
        from: newSeason.from,
        to: newSeason.to,
        priceMultiplier: 1.3,
      };
      setValue('seasons', [...seasons, season]);
      setNewSeason({ name: '' });
    }
  };

  const removeSeason = (id: string) => {
    setValue(
      'seasons',
      seasons.filter((s) => s.id !== id)
    );
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="pb-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">日期与规则配置</h2>
        <p className="text-sm text-muted-foreground mt-1">设置协议价不适用日期及旺季时段</p>
      </div>

      {/* Blackout Dates */}
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <CalendarOff className="w-5 h-5 text-muted-foreground" />
          <h3 className="text-base font-semibold text-foreground">
            不适用日期 (Blackout)
          </h3>
        </div>
        <p className="text-sm text-muted-foreground">
          配置协议价格不适用的日期段，如春节、国庆等节假日
        </p>

        {/* Existing Blackouts */}
        <div className="flex flex-wrap gap-2">
          {blackoutDates.map((blackout) => (
            <Badge
              key={blackout.id}
              variant="secondary"
              className={cn(
                'gap-2 py-2 px-4 text-sm bg-muted/60',
                highlighted && 'animate-pulse ring-2 ring-primary/50'
              )}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              {format(blackout.from, 'MM/dd', { locale: zhCN })} -{' '}
              {format(blackout.to, 'MM/dd', { locale: zhCN })}
              <button
                type="button"
                onClick={() => removeBlackout(blackout.id)}
                className="ml-1 hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </Badge>
          ))}
        </div>

        {/* Add New Blackout */}
        <div className="flex flex-col gap-4 p-5 bg-muted/30 rounded-lg">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm text-foreground font-medium">开始日期</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-11 justify-start gap-2 text-base">
                    <CalendarIcon className="w-5 h-5" />
                    {newBlackout.from
                      ? format(newBlackout.from, 'yyyy/MM/dd')
                      : '选择日期'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={newBlackout.from}
                    onSelect={(date) =>
                      setNewBlackout((prev) => ({ ...prev, from: date }))
                    }
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-foreground font-medium">结束日期</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-11 justify-start gap-2 text-base">
                    <CalendarIcon className="w-5 h-5" />
                    {newBlackout.to
                      ? format(newBlackout.to, 'yyyy/MM/dd')
                      : '选择日期'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={newBlackout.to}
                    onSelect={(date) =>
                      setNewBlackout((prev) => ({ ...prev, to: date }))
                    }
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={addBlackout}
            disabled={!newBlackout.from || !newBlackout.to}
            className="gap-2 h-10"
          >
            <Plus className="w-5 h-5" />
            添加不适用日期
          </Button>
        </div>
      </div>

      {/* Seasons */}
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-semibold text-foreground">旺季设置</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          配置旺季日期段，旺季期间将启用独立的房型价格
        </p>

        {/* Existing Seasons */}
        <div className="flex flex-wrap gap-2">
          {seasons.map((season, index) => (
            <Badge
              key={season.id}
              className={cn(
                'gap-2 py-2 px-4 text-sm bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 hover:bg-amber-100',
                highlighted && 'animate-pulse ring-2 ring-primary/50'
              )}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Season {index + 1}: {season.name}
              <span className="text-sm opacity-70">
                ({format(season.from, 'MM/dd')} - {format(season.to, 'MM/dd')})
              </span>
              <button
                type="button"
                onClick={() => removeSeason(season.id)}
                className="ml-1 hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </Badge>
          ))}
        </div>

        {/* Add New Season */}
        <div className="flex flex-col gap-4 p-5 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-900">
          <div className="space-y-2">
            <Label className="text-sm text-foreground font-medium">旺季名称</Label>
            <Input
              value={newSeason.name}
              onChange={(e) =>
                setNewSeason((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="如：暑期旺季"
              className="h-11 text-base"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm text-foreground font-medium">开始日期</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-11 justify-start gap-2 text-base">
                    <CalendarIcon className="w-5 h-5" />
                    {newSeason.from
                      ? format(newSeason.from, 'yyyy/MM/dd')
                      : '选择日期'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={newSeason.from}
                    onSelect={(date) =>
                      setNewSeason((prev) => ({ ...prev, from: date }))
                    }
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-foreground font-medium">结束日期</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-11 justify-start gap-2 text-base">
                    <CalendarIcon className="w-5 h-5" />
                    {newSeason.to
                      ? format(newSeason.to, 'yyyy/MM/dd')
                      : '选择日期'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={newSeason.to}
                    onSelect={(date) =>
                      setNewSeason((prev) => ({ ...prev, to: date }))
                    }
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Button
            type="button"
            onClick={addSeason}
            disabled={!newSeason.from || !newSeason.to || !newSeason.name}
            className="gap-2 h-10 bg-amber-500 hover:bg-amber-600 text-white"
          >
            <Plus className="w-5 h-5" />
            新增旺季
          </Button>
        </div>
      </div>
    </div>
  );
}
