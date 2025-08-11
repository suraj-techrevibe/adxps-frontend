export type ConsultAppointmentBookingCreatePayload = {
  type: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  hasAgreed: boolean;
};

export type ConsultAppointmentBooking = {
  id: string;
  referenceNumber: string;
  type: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  hasAgreed: boolean;
  createdAt: string;
  updateAt: string;
};

export type ConsultInstructorBookingCreatePayload = {
  type: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  notes?: string;
  hasAgreed: boolean;
};

export type ConsultInstructorBooking = {
  id: string;
  referenceNumber: string;
  type: string;
  scheduledAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  notes: string | null;
  hasAgreed: boolean;
  createdAt: string;
  updateAt: string;
};
