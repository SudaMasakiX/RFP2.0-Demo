import { HotelBranch } from './types';

export const MOCK_HOTELS: HotelBranch[] = [
  {
    id: 'h1', city: '上海', branchName: '如家·上海南京西路店', starLevel: '高档',
    roomTypes: [
      { id: 'h1-r1', roomType: '标准大床房', rackPrice: 680, agreementPrice: '428', breakfast: 'single', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '春节/国庆', servicePromises: ['free_upgrade', 'late_checkout'], filled: true },
      { id: 'h1-r2', roomType: '标准双床房', rackPrice: 720, agreementPrice: '448', breakfast: 'single', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '春节/国庆', servicePromises: ['late_checkout'], filled: true },
      { id: 'h1-r3', roomType: '商务套房', rackPrice: 1280, agreementPrice: '', breakfast: 'double', lra: 'nlra', cancelPolicy: 'free_48h', season: 'peak', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h2', city: '上海', branchName: '如家·上海虹桥店', starLevel: '中档',
    roomTypes: [
      { id: 'h2-r1', roomType: '标准大床房', rackPrice: 580, agreementPrice: '398', breakfast: 'single', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: ['welcome_fruit'], filled: true },
      { id: 'h2-r2', roomType: '商务大床房', rackPrice: 780, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'discount', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h3', city: '上海', branchName: '如家·上海浦东陆家嘴店', starLevel: '高档',
    roomTypes: [
      { id: 'h3-r1', roomType: '商务大床房', rackPrice: 880, agreementPrice: '468', breakfast: 'double', lra: 'lra', cancelPolicy: 'free_48h', season: 'peak', priceType: 'discount', blackoutDates: '春节', servicePromises: ['free_upgrade', 'welcome_fruit', 'gym_spa'], filled: true },
      { id: 'h3-r2', roomType: '豪华套房', rackPrice: 1680, agreementPrice: '', breakfast: 'double', lra: 'nlra', cancelPolicy: 'flexible', season: 'peak', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h4', city: '北京', branchName: '如家·北京国贸店', starLevel: '高档',
    roomTypes: [
      { id: 'h4-r1', roomType: '标准大床房', rackPrice: 720, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
      { id: 'h4-r2', roomType: '标准双床房', rackPrice: 750, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
      { id: 'h4-r3', roomType: '行政大床房', rackPrice: 980, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'low', priceType: 'discount', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h5', city: '北京', branchName: '如家·北京中关村店', starLevel: '中档',
    roomTypes: [
      { id: 'h5-r1', roomType: '标准双床房', rackPrice: 520, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
      { id: 'h5-r2', roomType: '标准大床房', rackPrice: 480, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'low', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h6', city: '北京', branchName: '如家·北京望京店', starLevel: '中档',
    roomTypes: [
      { id: 'h6-r1', roomType: '商务大床房', rackPrice: 650, agreementPrice: '458', breakfast: 'double', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '国庆', servicePromises: ['late_checkout', 'free_minibar'], filled: true },
    ],
  },
  {
    id: 'h7', city: '广州', branchName: '如家·广州天河店', starLevel: '中档',
    roomTypes: [
      { id: 'h7-r1', roomType: '标准大床房', rackPrice: 520, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
      { id: 'h7-r2', roomType: '标准双床房', rackPrice: 550, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'low', priceType: 'discount', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h8', city: '深圳', branchName: '如家·深圳南山店', starLevel: '高档',
    roomTypes: [
      { id: 'h8-r1', roomType: '标准大床房', rackPrice: 620, agreementPrice: '388', breakfast: 'single', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: ['gym_spa'], filled: true },
      { id: 'h8-r2', roomType: '豪华大床房', rackPrice: 880, agreementPrice: '558', breakfast: 'double', lra: 'lra', cancelPolicy: 'free_48h', season: 'peak', priceType: 'discount', blackoutDates: '春节/国庆', servicePromises: ['free_upgrade', 'airport_transfer'], filled: true },
    ],
  },
  {
    id: 'h9', city: '深圳', branchName: '如家·深圳福田CBD店', starLevel: '高档',
    roomTypes: [
      { id: 'h9-r1', roomType: '商务大床房', rackPrice: 780, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
      { id: 'h9-r2', roomType: '行政套房', rackPrice: 1380, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'flexible', season: 'peak', priceType: 'fixed', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
  {
    id: 'h10', city: '杭州', branchName: '如家·杭州西湖店', starLevel: '高档',
    roomTypes: [
      { id: 'h10-r1', roomType: '标准大床房', rackPrice: 580, agreementPrice: '368', breakfast: 'single', lra: 'lra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'fixed', blackoutDates: '国庆', servicePromises: ['welcome_fruit', 'meeting_room'], filled: true },
    ],
  },
  {
    id: 'h11', city: '成都', branchName: '如家·成都春熙路店', starLevel: '中档',
    roomTypes: [
      { id: 'h11-r1', roomType: '标准大床房', rackPrice: 480, agreementPrice: '338', breakfast: 'none', lra: 'lra', cancelPolicy: 'free_24h', season: 'low', priceType: 'fixed', blackoutDates: '', servicePromises: ['laundry'], filled: true },
      { id: 'h11-r2', roomType: '标准双床房', rackPrice: 520, agreementPrice: '', breakfast: 'none', lra: 'nlra', cancelPolicy: 'free_24h', season: 'normal', priceType: 'discount', blackoutDates: '', servicePromises: [], filled: false },
    ],
  },
];
