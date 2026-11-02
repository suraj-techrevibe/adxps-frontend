import axios from "axios";

import { Career } from "@workspace/types/career";
import { PaginatedResponse } from "@workspace/types/response";

async function getPublicCareers(query: string = "") {
  try {
    let url = `${process.env.NEXT_PUBLIC_DOMAIN_API}/careers/public`;

    if (query) {
      url += `?${query}`;
    }

    const res = await axios.get<PaginatedResponse<Career>>(url);
    return res.data;
  } catch {
    return null;
  }
}

export { getPublicCareers };
