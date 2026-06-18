import {
  BookingPayment,
  BookingWorkflow,
  GenderEnum,
  SalutationEnum,
  VisaStatusEnum,
} from "./shared.js";

type TaxFiling = {
  id: string;
  referenceNumber: string;
  title: SalutationEnum;
  firstName: string;
  middleName: string | null;
  lastName: string;
  dateOfBirth: string;
  gender: GenderEnum;
  address: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };
  phone: string;
  email: string;
  visaStatus: VisaStatusEnum;
  hasMedicare: boolean | null;
  workPosition: string;
  taxFileNumber: string;
  numberOfJobsOnTax: number;
  abn: {
    hasIncomeOnABN: boolean;
    abnNumber: string | null;
    incomeOnABN: number | null;
    totalClaimableExpenses: number | null;
  };
  shareMarket: {
    hasShareMarketTrade: boolean;
    incomeOnShareMarket: number | null;
  };
  spouse: {
    hasSpouseForFullYear: boolean;
    firstName: string | null;
    lastName: string | null;
    dateOfBirth: string | null;
    numberOfChildren: number | null;
    taxFileNumber: string | null;
    hasResidency: boolean | null;
    taxableIncome: number | null;
  };
  bank: {
    accountHolderName: string;
    bsbNumber: string;
    accountNumber: string;
    bankName: string;
  };
  identificationDoc: string;
  paymentDoc: string;
  notes: string | null;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

type TaxFilingCreatePayload = {
  title: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  address: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };
  phone: string;
  email: string;
  visaStatus: string;
  hasMedicare?: boolean;
  workPosition: string;
  taxFileNumber: string;
  numberOfJobsOnTax: number;
  abn: {
    hasIncomeOnABN: boolean;
    abnNumber?: string;
    incomeOnABN?: number;
    totalClaimableExpenses?: number;
  };
  shareMarket: {
    hasShareMarketTrade: boolean;
    incomeOnShareMarket?: number;
  };
  spouse: {
    hasSpouseForFullYear: boolean;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    numberOfChildren?: number;
    taxFileNumber?: string;
    hasResidency?: boolean;
    taxableIncome?: number;
  };
  bank: {
    accountHolderName: string;
    bsbNumber: string;
    accountNumber: string;
    bankName: string;
  };
  identificationDoc: string;
  paymentDoc: string;
  notes?: string;
  hasAgreed: boolean;
};

type TaxExpertBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  notes: string | null;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

type TaxExpertBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  notes?: string;
  hasAgreed: boolean;
};

type LoanInquiry = {
  id: string;
  source: "consultation" | "loan_category";
  loanType: string | null;
  loanAmount: number | null;
  name: string;
  email: string;
  phone: string;
  workflow: BookingWorkflow;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

type LoanInquiryCreatePayload = {
  source: "consultation" | "loan_category";
  loanType?: string;
  loanAmount?: number;
  name: string;
  email: string;
  phone: string;
};

export type {
  TaxFiling,
  TaxFilingCreatePayload,
  TaxExpertBooking,
  TaxExpertBookingCreatePayload,
  LoanInquiry,
  LoanInquiryCreatePayload,
};
