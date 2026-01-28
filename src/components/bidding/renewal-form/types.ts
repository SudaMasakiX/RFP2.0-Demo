export interface RenewalComparisonData {
  // Dates & Seasons (免审区)
  validityPeriod: {
    old: { from: string; to: string };
    new: { from: string; to: string };
  };
  seasons: SeasonComparison[];
  blackoutDates: {
    old: string[];
    new: string[];
  };
  
  // Price & Benefits (敏感区)
  roomTypes: RoomTypeComparison[];
}

export interface SeasonComparison {
  id: string;
  name: string;
  old: { from: string; to: string };
  new: { from: string; to: string };
}

export interface RoomTypeComparison {
  id: string;
  name: string;
  basePrice: { old: number; new: number };
  seasonPrice: { old: number; new: number };
  breakfast: { old: 'none' | 'single' | 'double'; new: 'none' | 'single' | 'double' };
  lra: { old: boolean; new: boolean };
}

export type ChangeStatus = 'unchanged' | 'date-only' | 'audit-required';

export interface ChangeDetectionResult {
  status: ChangeStatus;
  priceChanges: PriceChange[];
  benefitChanges: BenefitChange[];
  dateChanges: DateChange[];
}

export interface PriceChange {
  roomId: string;
  roomName: string;
  field: 'basePrice' | 'seasonPrice';
  oldValue: number;
  newValue: number;
  diff: number;
  diffPercent: number;
}

export interface BenefitChange {
  roomId: string;
  roomName: string;
  field: 'breakfast' | 'lra';
  oldValue: string | boolean;
  newValue: string | boolean;
  isDowngrade: boolean;
}

export interface DateChange {
  field: string;
  description: string;
}

export const BREAKFAST_LABELS: Record<string, string> = {
  none: '无早',
  single: '单早',
  double: '双早',
};

export const MOCK_RENEWAL_DATA: RenewalComparisonData = {
  validityPeriod: {
    old: { from: '2025-01-01', to: '2025-12-31' },
    new: { from: '2026-01-01', to: '2026-12-31' },
  },
  seasons: [
    {
      id: 'summer',
      name: '暑期旺季',
      old: { from: '2025-07-01', to: '2025-08-31' },
      new: { from: '2026-06-25', to: '2026-09-05' }, // 延长了5天
    },
  ],
  blackoutDates: {
    old: ['春节 (01-21~01-27)', '国庆 (10-01~10-07)'],
    new: ['春节 (01-29~02-04)', '国庆 (10-01~10-07)'],
  },
  roomTypes: [
    {
      id: 'deluxe-king',
      name: '豪华大床房',
      basePrice: { old: 480, new: 500 }, // 涨价20元
      seasonPrice: { old: 680, new: 720 },
      breakfast: { old: 'double', new: 'double' },
      lra: { old: true, new: true },
    },
    {
      id: 'executive-twin',
      name: '行政双床房',
      basePrice: { old: 520, new: 520 },
      seasonPrice: { old: 720, new: 720 },
      breakfast: { old: 'double', new: 'single' }, // 权益降级
      lra: { old: true, new: false }, // LRA取消
    },
  ],
};
