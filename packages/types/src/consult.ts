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

export type ConsultAppointmentBooking = {
  id: string;
  referenceNumber: string;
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

export type ConsultInstructorBooking = {
  id: string;
  referenceNumber: string;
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
  notes: string | null;
  hasAgreed: boolean;
  createdAt: string;
  updateAt: string;
};

export type ConsultInquirySubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  purpose: string;
  notes: string;
};
