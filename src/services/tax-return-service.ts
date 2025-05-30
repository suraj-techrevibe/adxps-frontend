import axios from "axios";

import { TaxReturn, TaxReturnCreatePayload } from "@/schemas/tax-return-schema";

export async function createTaxReturn(payload: TaxReturnCreatePayload) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/taxations";
  const res = await axios.post<TaxReturn>(baseUrl, payload);
  return res.data;
}
