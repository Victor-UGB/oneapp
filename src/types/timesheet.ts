type TImeEntryStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "APPROVED"
  | "REJECTED"
  | "INVOICED";

export interface TimeEntry {
  id: string;
  consultantId: string;
  engagementId: string;
  workDate: string;
  hours: number;
  description: string;
  status: TImeEntryStatus;
  assignedManagerId: string;
  rejectionReason?: string;
  submittedAt?: string;
  approvedAt?: string;
  invoicedAt?: string;
}

type CorrectionStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface CorrectionRequest {
  id: string;
  timeEntryId: string;
  requestedBy: string;
  reason: string;
  proposedChanges: {
    hours?: number;
    description?: string;
    workDate?: string;
  };
  status: CorrectionStatus;
  createdAt: string;
}
