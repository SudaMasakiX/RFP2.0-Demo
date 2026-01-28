export interface PaymentInfo {
  // 收款信息
  payeeName: string;       // 收款主体
  bankName: string;        // 收款行
  bankAccount: string;     // 收款账号
  // 结算方式
  settlementMethod: 'per-order' | 'weekly' | 'biweekly' | 'monthly';
  paymentMethods: ('onsite-corporate' | 'vcc')[];
}

export interface QuoteFormData {
  // Step 1: Basics & Promises
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  servicePromises: string[];
  invoiceType: 'regular' | 'special';
  taxRate: string;
  earliestCheckIn: string;
  latestCheckOut: string;
  
  // 结算与收款
  payment: PaymentInfo;
  
  // Step 2: Dates & Rules
  blackoutDates: DateRange[];
  seasons: Season[];
  
  // Step 3: Room Pricing
  roomTypes: RoomTypePricing[];
}

export const SETTLEMENT_METHOD_OPTIONS = [
  { value: 'per-order', label: '单结离店付' },
  { value: 'weekly', label: '周结' },
  { value: 'biweekly', label: '半月结' },
  { value: 'monthly', label: '月结' },
] as const;

export const PAYMENT_METHOD_OPTIONS = [
  { value: 'onsite-corporate', label: '对公付款' },
  { value: 'vcc', label: 'VCC支付' },
] as const;

// Payee account interface for dropdown
export interface PayeeAccount {
  id: string;
  payeeName: string;
  bankName: string;
  bankAccount: string;
}

// Mock payee accounts for dropdown selection
export const MOCK_PAYEE_ACCOUNTS: PayeeAccount[] = [
  {
    id: '1',
    payeeName: '上海星辰酒店管理有限公司',
    bankName: '中国工商银行上海市南京西路支行',
    bankAccount: '6222 0212 1234 5678 901',
  },
  {
    id: '2',
    payeeName: '北京商务酒店有限公司',
    bankName: '中国建设银行北京分行',
    bankAccount: '6227 0000 1234 5678',
  },
];

export interface DateRange {
  id: string;
  name: string;
  from: Date;
  to: Date;
}

export interface Season {
  id: string;
  name: string;
  from: Date;
  to: Date;
  priceMultiplier: number;
}

export interface RoomTypePricing {
  id: string;
  name: string;
  physicalRoomType: string;
  basePrice: string;
  baseBreakfast: 'none' | 'single' | 'double';
  seasonPrice: string;
  seasonBreakfast: 'none' | 'single' | 'double';
  lraEnabled: boolean;
  cancellationPolicy: string;
}

export interface QuoteTemplate {
  id: string;
  name: string;
  tier: string;
  data: Partial<QuoteFormData>;
}

export const SERVICE_PROMISE_OPTIONS = [
  { id: 'employee-pay', label: '支持员工到店付', icon: 'CreditCard' },
  { id: 'company-pay', label: '支持公司统一支付', icon: 'Building' },
  { id: 'no-guarantee', label: '免担保', icon: 'ShieldCheck' },
  { id: 'provide-details', label: '提供明细', icon: 'FileText' },
] as const;

export const CANCELLATION_POLICIES = [
  { value: '18:00-free', label: '18:00 前免费取消' },
  { value: '14:00-free', label: '14:00 前免费取消' },
  { value: 'day-before', label: '入住前一天免费取消' },
  { value: 'non-refundable', label: '不可取消/退改' },
] as const;

export const MOCK_TEMPLATES: QuoteTemplate[] = [
  {
    id: 'tier1',
    name: 'Tier 1 集团大客户档',
    tier: 'Tier 1',
    data: {
      contactName: '张经理',
      contactPhone: '13800138000',
      contactEmail: 'zhang@hotel.com',
      servicePromises: ['employee-pay', 'company-pay', 'no-guarantee', 'provide-details'],
      invoiceType: 'special',
      taxRate: '6',
      earliestCheckIn: '14:00',
      latestCheckOut: '12:00',
      payment: {
        payeeName: '上海星辰酒店管理有限公司',
        bankName: '中国工商银行上海市南京西路支行',
        bankAccount: '6222 0212 1234 5678 901',
        settlementMethod: 'monthly',
        paymentMethods: ['onsite-corporate', 'vcc'],
      },
      roomTypes: [
        {
          id: '1',
          name: '豪华大床房',
          physicalRoomType: 'deluxe-king',
          basePrice: '480',
          baseBreakfast: 'double',
          seasonPrice: '680',
          seasonBreakfast: 'double',
          lraEnabled: true,
          cancellationPolicy: '18:00-free',
        },
        {
          id: '2',
          name: '行政双床房',
          physicalRoomType: 'executive-twin',
          basePrice: '520',
          baseBreakfast: 'double',
          seasonPrice: '720',
          seasonBreakfast: 'double',
          lraEnabled: true,
          cancellationPolicy: '18:00-free',
        },
      ],
    },
  },
  {
    id: 'tier2',
    name: 'Tier 2 中型企业标准档',
    tier: 'Tier 2',
    data: {
      contactName: '李经理',
      contactPhone: '13900139000',
      contactEmail: 'li@hotel.com',
      servicePromises: ['employee-pay', 'company-pay'],
      invoiceType: 'regular',
      taxRate: '3',
      earliestCheckIn: '15:00',
      latestCheckOut: '11:00',
      payment: {
        payeeName: '北京商务酒店有限公司',
        bankName: '中国建设银行北京分行',
        bankAccount: '6227 0000 1234 5678',
        settlementMethod: 'biweekly',
        paymentMethods: ['onsite-corporate'],
      },
      roomTypes: [
        {
          id: '1',
          name: '标准大床房',
          physicalRoomType: 'standard-king',
          basePrice: '380',
          baseBreakfast: 'single',
          seasonPrice: '480',
          seasonBreakfast: 'single',
          lraEnabled: false,
          cancellationPolicy: '14:00-free',
        },
      ],
    },
  },
  {
    id: 'tier3',
    name: 'Tier 3 经济型企业档',
    tier: 'Tier 3',
    data: {
      contactName: '',
      contactPhone: '',
      contactEmail: '',
      servicePromises: ['employee-pay'],
      invoiceType: 'regular',
      taxRate: '3',
      earliestCheckIn: '15:00',
      latestCheckOut: '11:00',
      payment: {
        payeeName: '',
        bankName: '',
        bankAccount: '',
        settlementMethod: 'per-order',
        paymentMethods: ['onsite-corporate'],
      },
      roomTypes: [
        {
          id: '1',
          name: '标准房',
          physicalRoomType: 'standard',
          basePrice: '280',
          baseBreakfast: 'none',
          seasonPrice: '380',
          seasonBreakfast: 'none',
          lraEnabled: false,
          cancellationPolicy: 'day-before',
        },
      ],
    },
  },
];
