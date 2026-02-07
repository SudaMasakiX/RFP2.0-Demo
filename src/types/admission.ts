export type AdmissionStatus = 'passed' | 'risk' | 'blocked' | 'pending' | 'rejected';

export type CompletionStatus = 'waiting' | 'in-progress' | 'submitted' | 'approved' | 'rejected' | 'timeout';

export interface HotelAdmission {
  id: string;
  hotelName: string;
  hotelGroup?: string;
  city: string;
  district: string;
  starRating: number;
  roomCount: number;
  latitude?: number;
  longitude?: number;
  status: AdmissionStatus;
  riskTags?: string[];
  blockReason?: string;
  pendingItems?: string[];
  completionStatus?: CompletionStatus;
  completionDeadline?: string;
  completionProgress?: number;
  signingEntity?: string;
  signingEntityConfirmed: boolean;
  contactName?: string;
  contactPhone?: string;
  lastYearCooperated: boolean;
  lastYearNights?: number;
  rejectionReason?: string;
  rejectionNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdmissionStats {
  total: number;
  passed: number;
  risk: number;
  blocked: number;
  pending: number;
  rejected: number;
  candidate: number;
}

export interface CompletionTask {
  id: string;
  hotelId: string;
  hotelName: string;
  taskType: 'signing_entity' | 'contact_info' | 'license' | 'qualification' | 'other';
  status: CompletionStatus;
  assignee: string;
  deadline: string;
  remainingHours: number;
  submittedAt?: string;
  reviewNote?: string;
}
