import { useState } from 'react';
import { MapPin, ChevronDown, Search, Building2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export interface POI {
  id: string;
  name: string;
  city: string;
  address: string;
  employeeCount: number;
  currentCoverage: number; // percentage
  latitude: number;
  longitude: number;
}

interface POISelectorProps {
  pois: POI[];
  selectedPOIs: string[];
  onSelectPOI: (poiId: string) => void;
  onClearAll: () => void;
}

export function POISelector({ pois, selectedPOIs, onSelectPOI, onClearAll }: POISelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = pois.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.city.toLowerCase().includes(search.toLowerCase())
  );

  const selectedNames = pois
    .filter(p => selectedPOIs.includes(p.id))
    .map(p => p.name);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="min-w-[200px] justify-between gap-2 h-10"
        >
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            {selectedPOIs.length === 0 ? (
              <span className="text-muted-foreground">选择企业POI</span>
            ) : (
              <span className="truncate">
                {selectedNames.slice(0, 2).join('、')}
                {selectedNames.length > 2 && ` +${selectedNames.length - 2}`}
              </span>
            )}
          </div>
          <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[380px] p-0" align="start">
        <div className="p-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="搜索POI名称或城市..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          {selectedPOIs.length > 0 && (
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground">已选 {selectedPOIs.length} 个</span>
              <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={onClearAll}>
                清除全部
              </Button>
            </div>
          )}
        </div>
        <div className="max-h-[300px] overflow-y-auto p-1">
          {filtered.map((poi) => {
            const isSelected = selectedPOIs.includes(poi.id);
            return (
              <button
                key={poi.id}
                className={cn(
                  'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors',
                  isSelected ? 'bg-primary/5' : 'hover:bg-muted/50'
                )}
                onClick={() => onSelectPOI(poi.id)}
              >
                <div className={cn(
                  'w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5',
                  isSelected ? 'bg-primary border-primary' : 'border-border'
                )}>
                  {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{poi.name}</span>
                    <Badge variant="outline" className="text-xs shrink-0">{poi.city}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 truncate">{poi.address}</div>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {poi.employeeCount} 员工
                    </span>
                    <span>覆盖率 {poi.currentCoverage}%</span>
                  </div>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="p-6 text-center text-sm text-muted-foreground">
              未找到匹配的POI
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
