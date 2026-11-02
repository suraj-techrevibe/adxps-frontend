import { BookingPayment, BookingWorkflow } from "./shared.js";

export type ConsultAppointmentBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  appointmentType: string;
  scheduledAt: string;
  service: string;
  notes: string;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updateAt: string;
};

export type ConsultAppointmentBookingCreatePayload = {
  appointmentType: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  notes: string;
  hasAgreed: boolean;
};

export type ConsultInstructorBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  appointmentType: string;
  scheduledAt: string;
  service: string;
  desiredScore: string;
  goal: string;
  classMode: string;
  notes: string | null;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updateAt: string;
};

export type ConsultInstructorBookingCreatePayload = {
  appointmentType: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  desiredScore: string;
  goal: string;
  classMode: string;
  notes?: string;
  hasAgreed: boolean;
};
