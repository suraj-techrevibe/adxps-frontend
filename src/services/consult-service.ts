import axios from "axios";

import {
  ConsultAppointmentBooking,
  ConsultAppointmentBookingCreatePayload,
  ConsultClassBooking,
  ConsultClassBookingCreatePayload,
} from "@/schemas/consult-schema";

export async function createConsultAppointmentBooking(
  payload: ConsultAppointmentBookingCreatePayload
) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL + "/consult/appointment-booking";
  const res = await axios.post<ConsultAppointmentBooking>(baseUrl, payload);
  return res.data;
}

export async function createConsultClassBooking(
  payload: ConsultClassBookingCreatePayload
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/consult/class-booking";
  const res = await axios.post<ConsultClassBooking>(baseUrl, payload);
  return res.data;
}
