import axios from "axios";

import { Asset } from "@/schemas/asset-schema";

export async function uploadAsset(formData: FormData) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/assets/upload";
  const res = await axios.post<Asset>(baseUrl, formData);
  return res.data;
}
