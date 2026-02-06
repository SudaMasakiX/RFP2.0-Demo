export type BatchType = 'new' | 'renewal' | 'managed';
export type BatchTrack = 'standard' | 'quick';
export type BatchStatus = 'draft' | 'pending-validation' | 'validated' | 'in-progress' | 'completed' | 'cancelled';

export interface RenewalStrategy {
  renegotiationThreshold: number; // percentage
  allowedChanges: string[];
  autoApprovalRules: string[];
  autoApprovalFields: string[];
}

export interface ManagedImportFile {
  id: string;
  fileName: string;
  version: string;
  uploadedAt: string;
  totalRows: number;
  successCount: number;
  failedCount: number;
  conflictCount: number;
}

export interface CleaningResult {
  id: string;
  hotelName: string;
  status: 'success' | 'failed' | 'conflict';
  failureType?: string;
  fieldDiff?: { field: string; original: string; expected: string }[];
  conflictReason?: string;
}

export interface ProjectBatch {
  id: string;
  projectId: string;
  batchNumber: string;
  type: BatchType;
  track: BatchTrack;
  status: BatchStatus;
  name: string;
  
  // Common fields
  hotelCount: number;
  quickTrackCount: number;
  standardTrackCount: number;
  frozenAt?: string;
  listVersion: string;
  snapshotId?: string;
  
  // Renewal specific
  renewalStrategy?: RenewalStrategy;
  previousAgreementVersion?: string;
  expiringHotelCount?: number;
  
  // Managed specific
  importFileVersion?: string;
  cleaningVersion?: string;
  
  // Milestones
  milestones: BatchMilestone[];
  
  // Assignment
  managerId?: string;
  managerName?: string;
  approverId?: string;
  approverName?: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface BatchMilestone {
  id: string;
  name: string;
  type: 'reach-out' | 'change-submit' | 'lock-window' | 'data-completion' | 'onboarding-confirm' | 'acceptance';
  deadline: string;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
}

export interface ExpiringHotel {
  id: string;
  hotelName: string;
  hotelGroup?: string;
  city: string;
  expiryDate: string;
  daysToExpiry: number;
  lastYearPrice: number;
  lastYearNights: number;
  complianceScore: number;
  isQuickRenewalCandidate: boolean;
  quickRenewalReason?: string;
}

export interface ManagedHotel {
  id: string;
  hotelName: string;
  hotelGroup?: string;
  city: string;
  roomTypes: number;
  priceRange: string;
  signingEntity?: string;
  signingEntityConfirmed: boolean;
  hasOfflineContract: boolean;
  isQuickManagedCandidate: boolean;
  cleaningStatus: 'success' | 'failed' | 'conflict' | 'pending';
}
