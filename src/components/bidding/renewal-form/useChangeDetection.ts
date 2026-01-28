import { useMemo } from 'react';
import type {
  RenewalComparisonData,
  ChangeDetectionResult,
  PriceChange,
  BenefitChange,
  DateChange,
  ChangeStatus,
} from './types';
import { BREAKFAST_LABELS } from './types';

export function useChangeDetection(data: RenewalComparisonData): ChangeDetectionResult {
  return useMemo(() => {
    const priceChanges: PriceChange[] = [];
    const benefitChanges: BenefitChange[] = [];
    const dateChanges: DateChange[] = [];

    // Check room type changes
    data.roomTypes.forEach((room) => {
      // Base price
      if (room.basePrice.new !== room.basePrice.old) {
        priceChanges.push({
          roomId: room.id,
          roomName: room.name,
          field: 'basePrice',
          oldValue: room.basePrice.old,
          newValue: room.basePrice.new,
          diff: room.basePrice.new - room.basePrice.old,
          diffPercent: Math.round(((room.basePrice.new - room.basePrice.old) / room.basePrice.old) * 100),
        });
      }

      // Season price
      if (room.seasonPrice.new !== room.seasonPrice.old) {
        priceChanges.push({
          roomId: room.id,
          roomName: room.name,
          field: 'seasonPrice',
          oldValue: room.seasonPrice.old,
          newValue: room.seasonPrice.new,
          diff: room.seasonPrice.new - room.seasonPrice.old,
          diffPercent: Math.round(((room.seasonPrice.new - room.seasonPrice.old) / room.seasonPrice.old) * 100),
        });
      }

      // Breakfast
      if (room.breakfast.new !== room.breakfast.old) {
        const breakfastRank = { none: 0, single: 1, double: 2 };
        const isDowngrade = breakfastRank[room.breakfast.new] < breakfastRank[room.breakfast.old];
        benefitChanges.push({
          roomId: room.id,
          roomName: room.name,
          field: 'breakfast',
          oldValue: BREAKFAST_LABELS[room.breakfast.old],
          newValue: BREAKFAST_LABELS[room.breakfast.new],
          isDowngrade,
        });
      }

      // LRA
      if (room.lra.new !== room.lra.old) {
        benefitChanges.push({
          roomId: room.id,
          roomName: room.name,
          field: 'lra',
          oldValue: room.lra.old,
          newValue: room.lra.new,
          isDowngrade: room.lra.old && !room.lra.new,
        });
      }
    });

    // Check season changes
    data.seasons.forEach((season) => {
      if (season.old.from !== season.new.from || season.old.to !== season.new.to) {
        dateChanges.push({
          field: `season-${season.id}`,
          description: `${season.name}时间调整`,
        });
      }
    });

    // Check blackout changes
    const oldBlackouts = data.blackoutDates.old.join(',');
    const newBlackouts = data.blackoutDates.new.join(',');
    if (oldBlackouts !== newBlackouts) {
      dateChanges.push({
        field: 'blackout',
        description: '不适用日期调整',
      });
    }

    // Determine status
    let status: ChangeStatus = 'unchanged';
    
    const hasPriceIncrease = priceChanges.some((c) => c.diff > 0);
    const hasBenefitDowngrade = benefitChanges.some((c) => c.isDowngrade);
    
    if (hasPriceIncrease || hasBenefitDowngrade) {
      status = 'audit-required';
    } else if (dateChanges.length > 0 || priceChanges.some((c) => c.diff < 0) || benefitChanges.some((c) => !c.isDowngrade)) {
      status = 'date-only';
    }

    return {
      status,
      priceChanges,
      benefitChanges,
      dateChanges,
    };
  }, [data]);
}
