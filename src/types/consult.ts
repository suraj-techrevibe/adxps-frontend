export type ConsultAppointmentBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
};

export type ConsultAppointmentBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  createdAt: string;
  updateAt: string;
};

export type ConsultInstructorBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  mode: string;
  notes?: string;
};

export type ConsultInstructorBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  mode: string;
  notes: string | null;
  createdAt: string;
  updateAt: string;
};
