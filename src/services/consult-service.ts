import axios from "axios";

import {
  ConsultAppointmentBooking,
  ConsultAppointmentBookingCreatePayload,
  ConsultInstructorBooking,
  ConsultInstructorBookingCreatePayload,
} from "@/schemas/consult-schema";

export async function createConsultAppointmentBooking(
  payload: ConsultAppointmentBookingCreatePayload
) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL + "/consult/appointment-booking";
  const res = await axios.post<ConsultAppointmentBooking>(baseUrl, payload);
  return res.data;
}

export async function createConsultInstructorBooking(
  payload: ConsultInstructorBookingCreatePayload
) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL + "/consult/instructor-booking";
  const res = await axios.post<ConsultInstructorBooking>(baseUrl, payload);
  return res.data;
}
