import axios from "axios";

import { EmptyResponse } from "@/types/response";
import { GeneralInquirySubmitPayload } from "@/types/general-inquiry";

export async function submitGeneralInquiry(
  payload: GeneralInquirySubmitPayload
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/inquiry";
  const res = await axios.post<EmptyResponse>(baseUrl, payload);
  return res.data;
}
