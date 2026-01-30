import { UseFormReturn } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { RoomPricingCard } from './RoomPricingCard';
import type { QuoteFormData, RoomTypePricing } from './types';

interface QuoteFormStep3Props {
  form: UseFormReturn<QuoteFormData>;
  highlighted: boolean;
}

export function QuoteFormStep3({ form, highlighted }: QuoteFormStep3Props) {
  const { watch, setValue } = form;
  const roomTypes = watch('roomTypes') || [];
  const seasons = watch('seasons') || [];
  const hasSeasons = seasons.length > 0;

  // Mock RFP requirements for conflict detection
  const rfpRequirements = {
    requiresLRA: true,
    requiresDoubleBreakfast: true,
  };

  const addRoomType = () => {
    const newRoom: RoomTypePricing = {
      id: Date.now().toString(),
      name: '',
      physicalRoomType: '',
      basePrice: '',
      baseBreakfast: 'single',
      seasonPrice: '',
      seasonBreakfast: 'single',
      lraEnabled: false,
      cancellationPolicy: '18:00-free',
    };
    setValue('roomTypes', [...roomTypes, newRoom]);
  };

  const updateRoomType = (id: string, updates: Partial<RoomTypePricing>) => {
    setValue(
      'roomTypes',
      roomTypes.map((room) =>
        room.id === id ? { ...room, ...updates } : room
      )
    );
  };

  const removeRoomType = (id: string) => {
    setValue(
      'roomTypes',
      roomTypes.filter((room) => room.id !== id)
    );
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">房型报价配置</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {hasSeasons
              ? '已配置旺季，每个房型可设置旺季独立价格'
              : '尚未配置旺季，如需设置旺季价格请返回上一步'}
          </p>
        </div>
        <Button type="button" variant="outline" onClick={addRoomType} className="gap-2 h-10">
          <Plus className="w-5 h-5" />
          添加房型
        </Button>
      </div>

      {/* Room Cards */}
      <div className="space-y-5">
        {roomTypes.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <p className="text-base text-muted-foreground">暂无房型配置</p>
            <p className="text-sm text-muted-foreground mt-2">
              点击"添加房型"按钮开始配置
            </p>
          </div>
        ) : (
          roomTypes.map((room) => (
            <RoomPricingCard
              key={room.id}
              room={room}
              hasSeasons={hasSeasons}
              rfpRequirements={rfpRequirements}
              onUpdate={(updates) => updateRoomType(room.id, updates)}
              onRemove={() => removeRoomType(room.id)}
              highlighted={highlighted}
            />
          ))
        )}
      </div>
    </div>
  );
}
