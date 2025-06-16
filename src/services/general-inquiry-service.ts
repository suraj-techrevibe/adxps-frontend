import axios from "axios";

import {
  GeneralInquiry,
  GeneralInquirySubmitPayload,
} from "@/schemas/general-inquiry-schema";

export async function submitGeneralInquiry(
  payload: GeneralInquirySubmitPayload
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/inquiry";
  const res = await axios.post<GeneralInquiry>(baseUrl, payload);
  return res.data;
}
