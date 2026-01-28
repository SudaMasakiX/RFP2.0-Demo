export type TaskType = 'rfp' | 'renewal' | 'onboarding';
export type TaskStatus = 'pending' | 'processing' | 'completed';

export interface BaseTask {
  id: string;
  enterpriseName: string;
  projectName: string;
  distance: string;
  isNearby: boolean;
  isHighValue: boolean;
  deadline: string;
  daysLeft: number;
  status: TaskStatus;
  lastUpdate?: string;
}

export interface RFPTask extends BaseTask {
  type: 'rfp';
  potentialNights: number;
  quoteStatus: 'pending' | 'quoting' | 'quoted' | 'negotiating';
}

export interface RenewalTask extends BaseTask {
  type: 'renewal';
  lastYearPrice: number;
  suggestedPrice: number;
  priceChange: number; // percentage
  lastYearNights: number;
}

export interface OnboardingTask extends BaseTask {
  type: 'onboarding';
  roomTypesCount: number;
  autoEffectHours: number;
  tmcName: string;
}

export type BiddingTask = RFPTask | RenewalTask | OnboardingTask;

export interface RoomTypeQuote {
  id: string;
  name: string;
  basePrice: number;
  seasons: {
    peak: number;
    normal: number;
    low: number;
  };
  breakfast: number;
  lra: boolean;
}

export interface QuoteTemplate {
  id: string;
  name: string;
  roomTypes: RoomTypeQuote[];
}
