export interface SeasonPrice {
  seasonName: string;
  price: number | null;
}

export interface OnboardingRoomType {
  id: string;
  name: string;
  bedType: string;
  breakfast: 'none' | 'single' | 'double';
  wifi: string;
  cancelPolicy: string;
  basePrice: number;
  seasonPrices: SeasonPrice[];
  lra: boolean;
}

export interface PaymentInfo {
  // 收款信息
  payeeName: string;       // 收款主体
  bankName: string;        // 收款行
  bankAccount: string;     // 收款账号
  // 结算方式
  settlementMethod: 'per-order' | 'weekly' | 'biweekly' | 'monthly';
  paymentMethods: ('onsite-corporate' | 'vcc')[];
}

export interface OnboardingFormData {
  // 协议期与规则
  validityPeriod: { from: string; to: string };
  seasons: { name: string; from: string; to: string }[];
  blackoutDates: string[];
  checkInTime: string;
  checkOutTime: string;
  guaranteePolicy: string;        // 担保政策
  bookingChannels: string[];       // 预订渠道
  minRoomNights: number;           // 最低保证间夜
  commissionRate: string;          // 佣金/返佣
  childrenPolicy: string;          // 儿童政策
  parkingPolicy: string;           // 停车政策
  
  // 房型与价格
  roomTypes: OnboardingRoomType[];
  
  // 酒店基础信息
  hotelPhone: string;
  confirmEmail: string;
  invoiceType: string;
  
  // 结算与收款
  payment: PaymentInfo;

  // 服务承诺
  servicePromises: string[];
}

export const SETTLEMENT_METHOD_LABELS: Record<string, string> = {
  'per-order': '单结离店付',
  'weekly': '周结',
  'biweekly': '半月结',
  'monthly': '月结',
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  'onsite-corporate': '对公付款',
  'vcc': 'VCC支付',
};

export const BREAKFAST_LABELS: Record<string, string> = {
  none: '无早',
  single: '单早',
  double: '双早',
};

export const MOCK_ONBOARDING_DATA: OnboardingFormData = {
  validityPeriod: { from: '2026-01-01', to: '2026-12-31' },
  seasons: [
    { name: '旺季', from: '07-01', to: '08-31' },
    { name: '淡季', from: '11-15', to: '02-28' },
    { name: '寒假', from: '01-15', to: '02-15' },
    { name: '暑假', from: '07-10', to: '08-25' },
  ],
  blackoutDates: ['春节 (02-10~02-17)', '国庆 (10-01~10-07)'],
  checkInTime: '14:00',
  checkOutTime: '12:00',
  guaranteePolicy: '18:00后需信用卡担保，No-Show扣首晚房费',
  bookingChannels: ['GDS', '邮件', '电话', '在线预订平台'],
  minRoomNights: 200,
  commissionRate: '10% (含税)',
  childrenPolicy: '12岁以下儿童免费加床（限1位）',
  parkingPolicy: '协议客户免费地下停车，限1辆/间',
  roomTypes: [
    {
      id: '1',
      name: '豪华大床房',
      bedType: '大床 (1.8m)',
      breakfast: 'double',
      wifi: '免费WiFi',
      cancelPolicy: '18:00前免费取消',
      basePrice: 458,
      seasonPrices: [
        { seasonName: '旺季', price: 558 },
        { seasonName: '淡季', price: 388 },
        { seasonName: '寒假', price: 498 },
        { seasonName: '暑假', price: 558 },
      ],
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
      seasonPrices: [
        { seasonName: '旺季', price: 618 },
        { seasonName: '淡季', price: 418 },
        { seasonName: '寒假', price: 528 },
        { seasonName: '暑假', price: 618 },
      ],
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
      seasonPrices: [
        { seasonName: '旺季', price: 928 },
        { seasonName: '淡季', price: 688 },
        { seasonName: '寒假', price: null },
        { seasonName: '暑假', price: 928 },
      ],
      lra: false,
    },
  ],
  hotelPhone: '021-8888-6666',
  confirmEmail: 'reservation@hotel.com',
  invoiceType: '增值税专用发票 (6%)',
  payment: {
    payeeName: '上海星辰酒店管理有限公司',
    bankName: '中国工商银行上海市南京西路支行',
    bankAccount: '6222 0212 1234 5678 901',
    settlementMethod: 'monthly',
    paymentMethods: ['onsite-corporate', 'vcc'],
  },
  servicePromises: ['free_upgrade', 'late_checkout', 'welcome_fruit', 'gym_spa'],
};
