export enum BookingWorkflowStatusEnum {
  SUBMITTED = "SUBMITTED",
  IN_PROGRESS = "IN_PROGRESS",
  ON_HOLD = "ON_HOLD",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum BookingPaymentStatusEnum {
  PENDING = "PENDING",
  NOT_REQUIRED = "NOT_REQUIRED",
  PAID = "PAID",
  REFUNDED = "REFUNDED",
  FAILED = "FAILED",
}

export type KirtanSaanjhWorkflow = {
  status: BookingWorkflowStatusEnum;
  completedAt: string | null;
  cancelledAt: string | null;
  adminNotes: string | null;
};

export type KirtanSaanjhPayment = {
  status: BookingPaymentStatusEnum;
  amount: number | null;
  currency: string | null;
  paidAt: string | null;
  refundedAt: string | null;
};

export type KirtanSaanjhVolunteer = {
  id: string;
  firstName: string;
  contactNumber: string;
  email: string;
  helpArea: string;
  notes: string;
  workflow: KirtanSaanjhWorkflow;
  createdAt: string;
  updatedAt: string;
};

export type KirtanSaanjhPartner = {
  id: string;
  firstName: string;
  organisationName: string;
  email: string;
  organisationDetails: string;
  website: string;
  partnerType: string;
  interestMessage: string;
  notes: string;
  workflow: KirtanSaanjhWorkflow;
  createdAt: string;
  updatedAt: string;
};

export type KirtanSaanjhContribution = {
  id: string;
  amount: number;
  currency: string;
  donorName: string;
  donorEmail: string;
  horacShare: number;
  payment: KirtanSaanjhPayment;
  stripeSessionId: string | null;
  stripePaymentIntentId: string | null;
  createdAt: string;
  updatedAt: string;
};

export enum KirtanSaanjhUpdateStatusEnum {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
}

export type KirtanSaanjhUpdate = {
  id: string;
  title: string;
  body: string;
  tag: string;
  image: string | null;
  externalUrl: string | null;
  status: KirtanSaanjhUpdateStatusEnum;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type KirtanSaanjhUpdatePayload = {
  title?: string;
  body?: string;
  tag?: string;
  image?: string | null;
  externalUrl?: string | null;
  status?: KirtanSaanjhUpdateStatusEnum;
  order?: number;
};

export type KirtanSaanjhWorkflowUpdatePayload = {
  status: BookingWorkflowStatusEnum;
  adminNotes?: string;
};

// Content section types
export enum KirtanSaanjhContentSectionEnum {
  HERO = "hero",
  WHY = "why",
  GET_INVOLVED = "get-involved",
  VOLUNTEER = "volunteer",
  CONTRIBUTION = "contribution",
  COMMUNITY = "community",
  HEADER = "header",
  FOOTER = "footer",
  EVENT_INFO_BAR = "event-info-bar",
}

export type KirtanSaanjhContent = {
  id: string;
  section: KirtanSaanjhContentSectionEnum;
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type KirtanSaanjhContentPayload = {
  data: Record<string, unknown>;
};
