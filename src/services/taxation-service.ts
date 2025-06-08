import axios from "axios";

import { FileTaxInfo, FileTaxCreatePayload } from "@/schemas/taxation-schema";

export async function fileTax(payload: FileTaxCreatePayload) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/taxations";
  const res = await axios.post<FileTaxInfo>(baseUrl, payload);
  return res.data;
}
