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
  
  // Step 2: Dates & Rules
  blackoutDates: DateRange[];
  seasons: Season[];
  
  // Step 3: Room Pricing
  roomTypes: RoomTypePricing[];
}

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
