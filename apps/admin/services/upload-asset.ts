import axios from "axios";

import { Asset } from "@/schemas/asset";

export async function uploadAsset(formData: FormData) {
  const baseUrl = process.env.NEXT_PUBLIC_DOMAIN_API + "/assets/upload";
  const res = await axios.post<Asset>(baseUrl, formData);
  return res.data;
}
