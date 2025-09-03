import axios from "axios";

import { EventInfo } from "@/types/event";
import { PaginatedResponse } from "@/types/response";

export async function getPublicEvents(query: string = "") {
  try {
    let url = `${process.env.NEXT_PUBLIC_API_URL}/events/public`;

    if (query) {
      url += `?${query}`;
    }

    const res = await axios.get<PaginatedResponse<EventInfo>>(url);
    return res.data;
  } catch {
    return null;
  }
}

export async function getPublicEventBySlug(slug: string) {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/events/public/${slug}`;

    const res = await axios.get<EventInfo>(url);
    return res.data;
  } catch {
    return null;
  }
}
