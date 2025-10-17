import axios from "axios";

import { EventInfo } from "@workspace/types/event";
import { PaginatedResponse } from "@workspace/types/response";

async function getPublicEvents(query: string = "") {
  try {
    let url = `${process.env.NEXT_PUBLIC_DOMAIN_API}/events/public`;

    if (query) {
      url += `?${query}`;
    }

    const res = await axios.get<PaginatedResponse<EventInfo>>(url);
    return res.data;
  } catch {
    return null;
  }
}

export { getPublicEvents };
