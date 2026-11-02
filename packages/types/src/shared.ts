export enum SalutationEnum {
  Mr = "Mr",
  Mrs = "Mrs",
  Miss = "Miss",
  None = "None",
}

export enum GenderEnum {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

export enum VisaStatusEnum {
  StudentAndTrainingVisa = "Student and Training Visa",
  TemporaryGraduateVisa = "Temporary Graduate Visa",
  PermanentResidentVisa = "Permanent Resident Visa",
  EmployerSponsoredVisa = "Employer Sponsored Visa",
  BridgingVisa = "Bridging Visa",
  BridgingToPermanentResidency = "Bridging to Permanent Residency",
  WorkingHolidayAndWorkVisa = "Working Holiday and Work Visa",
  BusinessAndInvestmentVisa = "Business and Investment Visa",
  Citizenship = "Citizenship",
  OtherVisa = "Other Visa",
}

export enum BookingWorkflowStatusEnum {
  SUBMITTED = "SUBMITTED",
  IN_PROGRESS = "IN_PROGRESS",
  ON_HOLD = "ON_HOLD",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export type BookingWorkflow = {
  status: BookingWorkflowStatusEnum;
  completedAt: Date | null;
  cancelledAt: Date | null;
  adminNotes: string | null;
};

export enum BookingPaymentStatusEnum {
  PENDING = "PENDING",
  NOT_REQUIRED = "NOT_REQUIRED",
  PAID = "PAID",
  REFUNDED = "REFUNDED",
  FAILED = "FAILED",
}

export type BookingPayment = {
  status: BookingPaymentStatusEnum;
  amount: number | null;
  currency: string | null;
  paidAt: Date | null;
  refundedAt: Date | null;
};

export type BookingWorkflowUpdatePayload = {
  id: string;
  body: {
    status?: string;
    adminNotes?: string | null;
  };
};

export type BookingPaymentUpdatePayload = {
  id: string;
  body: {
    status?: string;
    amount?: number | null;
    currency?: string | null;
  };
};
