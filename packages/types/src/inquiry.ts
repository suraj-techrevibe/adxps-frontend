import { BookingWorkflow } from "./shared.js";

export type MortgageBrokerInquirySubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  purpose: string;
  notes: string;
};

export type TravelInquirySubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  purpose: string;
  notes: string;
};

export type ConsultInquirySubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  purpose: string;
  notes: string;
};

export type ContactSubmission = {
  id: string;
  module: "CORE" | "TRAVEL" | "TAXATION" | "CONSULT" | "EVENT";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  purpose: string;
  notes: string;
  workflow: BookingWorkflow;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ContactSubmissionCreatePayload = {
  module: "CORE" | "TRAVEL" | "TAXATION" | "CONSULT" | "EVENT";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  purpose: string;
  notes: string;
};
