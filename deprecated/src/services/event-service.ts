import axios from "axios";

import {
  EventBooking,
  EventInfo,
  EventTicketsCheckoutPayload,
  EventTicketsCheckoutResponse,
} from "@/types/event";
import { PaginatedResponse } from "@/types/response";
import { FreeEventReserveFormValues } from "@/schemas/event-schema";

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

export async function checkoutEventTickets(
  slug: string,
  payload: EventTicketsCheckoutPayload
) {
  const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/events/public/${slug}/checkout`;
  const res = await axios.post<EventTicketsCheckoutResponse>(baseUrl, payload);
  return res.data;
}

export async function reserveFreeEvent(
  slug: string,
  payload: FreeEventReserveFormValues
) {
  const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/events/public/${slug}/free-reserve`;
  const res = await axios.post<EventBooking>(baseUrl, payload);
  return res.data;
}
