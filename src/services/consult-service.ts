import axios from "axios";

import { EmptyResponse } from "@/schemas/shared-schema";
import { ConsultAppointmentBookingCreatePayload } from "@/schemas/consult-schema";

export async function createConsultAppointmentBooking(
  payload: ConsultAppointmentBookingCreatePayload
) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL + "/consult/appointment-booking";
  const res = await axios.post<EmptyResponse>(baseUrl, payload);
  return res.data;
}
