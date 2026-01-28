export type PortalType = 'tmc' | 'hotel' | 'enterprise';

export interface TodoItem {
  id: string;
  type: 'quote' | 'negotiate' | 'sign' | 'data' | 'compliance' | 'complaint';
  title: string;
  description: string;
  count: number;
  urgentCount: number;
  deadline?: string;
}

export interface KPIItem {
  id: string;
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
  variant?: 'default' | 'warning' | 'success' | 'danger';
}

export interface ProjectBatch {
  id: string;
  name: string;
  type: 'new' | 'renewal' | 'managed';
  currentStep: number;
  totalSteps: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  blockedReason?: string;
  owner: string;
  dueDate: string;
}

export interface HotelOpportunity {
  id: string;
  enterpriseName: string;
  distance: string;
  heatScore: number;
  potentialNights: number;
  status: 'pending-quote' | 'quoting' | 'quoted' | 'negotiating';
  deadline: string;
}

export interface AgreementAsset {
  id: string;
  hotelName: string;
  status: 'active' | 'expiring' | 'expired';
  healthScore: number;
  riskTags: string[];
  expiryDate?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
  children?: NavItem[];
}
