export type BreakfastType = 'none' | 'single' | 'double';
export type LRAType = 'lra' | 'nlra';
export type CancelPolicy = 'free_24h' | 'free_48h' | 'non_refundable' | 'flexible';

export type SeasonType = 'peak' | 'normal' | 'low';

export interface RoomTypeEntry {
  id: string;
  roomType: string;
  rackPrice: number;
  agreementPrice: string;
  breakfast: BreakfastType;
  lra: LRAType;
  cancelPolicy: CancelPolicy;
  season: SeasonType;
  filled: boolean;
}

export const SEASON_OPTIONS = [
  { value: 'peak', label: '旺季' },
  { value: 'normal', label: '平季' },
  { value: 'low', label: '淡季' },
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
