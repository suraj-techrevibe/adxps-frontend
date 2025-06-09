import axios from "axios";

import {
  TaxExpertBooking,
  TaxExpertBookingCreatePayload,
  TaxFiling,
  TaxFilingCreatePayload,
} from "@/schemas/taxation-schema";

export async function createTaxFiling(payload: TaxFilingCreatePayload) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/taxation/tax-filing";
  const res = await axios.post<TaxFiling>(baseUrl, payload);
  return res.data;
}

export async function createTaxExpertBooking(
  payload: TaxExpertBookingCreatePayload
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/taxation/expert-booking";
  const res = await axios.post<TaxExpertBooking>(baseUrl, payload);
  return res.data;
}
