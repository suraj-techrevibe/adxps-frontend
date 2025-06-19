import axios from "axios";

import { EmptyResponse } from "@/schemas/shared-schema";
import { GeneralInquirySubmitPayload } from "@/schemas/general-inquiry-schema";

export async function submitGeneralInquiry(
  payload: GeneralInquirySubmitPayload
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/inquiry";
  const res = await axios.post<EmptyResponse>(baseUrl, payload);
  return res.data;
}
