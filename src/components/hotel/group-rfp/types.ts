export type BreakfastType = 'none' | 'single' | 'double';
export type LRAType = 'lra' | 'nlra';
export type CancelPolicy = 'free_24h' | 'free_48h' | 'non_refundable' | 'flexible';

export type SeasonType = 'peak' | 'normal' | 'low';
export type PriceType = 'fixed' | 'discount';

export interface RoomTypeEntry {
  id: string;
  roomType: string;
  rackPrice: number;
  agreementPrice: string;
  discountRate: string;
  breakfast: BreakfastType;
  lra: LRAType;
  cancelPolicy: CancelPolicy;
  season: SeasonType;
  priceType: PriceType;
  blackoutDates: string;
  servicePromises: string[];
  filled: boolean;
}

export const SEASON_OPTIONS = [
  { value: 'peak', label: '旺季' },
  { value: 'normal', label: '平季' },
  { value: 'low', label: '淡季' },
];

export const SERVICE_PROMISE_OPTIONS = [
  { value: 'free_upgrade', label: '免费升房' },
  { value: 'late_checkout', label: '延迟退房' },
  { value: 'welcome_fruit', label: '欢迎水果' },
  { value: 'free_minibar', label: '免费迷你吧' },
  { value: 'airport_transfer', label: '接送机' },
  { value: 'meeting_room', label: '免费会议室' },
  { value: 'laundry', label: '免费洗衣' },
  { value: 'gym_spa', label: '健身/SPA' },
];

export interface HotelBranch {
  id: string;
  city: string;
  branchName: string;
  starLevel: string;
  roomTypes: RoomTypeEntry[];
}

export const BREAKFAST_OPTIONS = [
  { value: 'none', label: '无早' },
  { value: 'single', label: '单早' },
  { value: 'double', label: '双早' },
];

export const LRA_OPTIONS = [
  { value: 'lra', label: 'LRA' },
  { value: 'nlra', label: 'NLRA' },
];

export const CANCEL_POLICY_OPTIONS = [
  { value: 'free_24h', label: '24h免费取消' },
  { value: 'free_48h', label: '48h免费取消' },
  { value: 'non_refundable', label: '不可取消' },
  { value: 'flexible', label: '弹性取消' },
];

export const PRICE_TYPE_OPTIONS = [
  { value: 'fixed', label: '固定价' },
  { value: 'discount', label: '折扣价' },
];
