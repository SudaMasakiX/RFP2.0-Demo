export interface OnboardingRoomType {
  id: string;
  name: string;
  bedType: string;
  breakfast: 'none' | 'single' | 'double';
  wifi: string;
  cancelPolicy: string;
  basePrice: number;
  seasonPrice: number | null;
  lra: boolean;
}

export interface OnboardingFormData {
  // 协议期与规则
  validityPeriod: { from: string; to: string };
  season: { from: string; to: string } | null;
  blackoutDates: string[];
  checkInTime: string;
  checkOutTime: string;
  
  // 房型与价格
  roomTypes: OnboardingRoomType[];
  
  // 酒店基础信息
  hotelPhone: string;
  confirmEmail: string;
  invoiceType: string;
}

export const BREAKFAST_LABELS: Record<string, string> = {
  none: '无早',
  single: '单早',
  double: '双早',
};

export const MOCK_ONBOARDING_DATA: OnboardingFormData = {
  validityPeriod: { from: '2026-01-01', to: '2026-12-31' },
  season: { from: '07-15', to: '08-20' },
  blackoutDates: ['春节 (02-10~02-17)', '国庆 (10-01~10-07)'],
  checkInTime: '14:00',
  checkOutTime: '12:00',
  roomTypes: [
    {
      id: '1',
      name: '豪华大床房',
      bedType: '大床 (1.8m)',
      breakfast: 'double',
      wifi: '免费WiFi',
      cancelPolicy: '18:00前免费取消',
      basePrice: 458,
      seasonPrice: 558,
      lra: true,
    },
    {
      id: '2',
      name: '商务双床房',
      bedType: '双床 (1.2m×2)',
      breakfast: 'double',
      wifi: '免费WiFi',
      cancelPolicy: '18:00前免费取消',
      basePrice: 488,
      seasonPrice: 598,
      lra: true,
    },
    {
      id: '3',
      name: '行政套房',
      bedType: '大床 (2.0m)',
      breakfast: 'single',
      wifi: '免费WiFi',
      cancelPolicy: '不可取消',
      basePrice: 788,
      seasonPrice: null,
      lra: false,
    },
  ],
  hotelPhone: '021-8888-6666',
  confirmEmail: 'reservation@hotel.com',
  invoiceType: '增值税专用发票 (6%)',
};
