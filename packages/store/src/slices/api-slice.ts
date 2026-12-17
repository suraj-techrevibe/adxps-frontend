import { Mutex } from "async-mutex";
import {
  type BaseQueryFn,
  createApi,
  type FetchArgs,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import type { ApiErrorResponse } from "@workspace/types/response";

const mutex = new Mutex();

let currentAppName: string | undefined;

export function setApiAppName(appName?: string) {
  currentAppName = appName;
}

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_DOMAIN_API,
  prepareHeaders: (headers) => {
    if (currentAppName) {
      headers.set("X-App-Name", currentAppName);
    }
    return headers;
  },
  credentials: "include",
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();

  let result = await baseQuery(args, api, extraOptions);

  if (
    result.error &&
    result.error.status === 401 &&
    (result.error?.data as ApiErrorResponse["data"])?.message ===
      "Token expired"
  ) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const refreshResult = await baseQuery(
          {
            url: "/auth/refresh-token",
            method: "POST",
          },
          api,
          extraOptions
        );

        if (refreshResult.data) {
          result = await baseQuery(args, api, extraOptions);
        }
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Profile",
    // Account
    "MyLoyaltyTransactions",
    "MyVouchers",
    "Referral",
    // Core
    "PublicRemitCurrencies",
    "PublicTestimonials",
    // Travel
    "PublicTravelFlightDeals",
    // Event
    "PublicEvents",
    "PublicGalleryImages",
    "MyEvents",
    "MyBookings",
    "EventManagementUsers",
    "EventPromotions",
    // Kirtan Saanjh
    "KirtanVolunteers",
    "KirtanPartners",
    "KirtanDonations",
    "KirtanSaanjhContent",
    // Admin
    "Users",
    "TaxFilings",
    "TaxExpertBookings",
    "TravelFlightDeals",
    "TravelFlightBookings",
    "TravelPackageBookings",
    "ConsultAppointmentBookings",
    "ConsultInstructorBookings",
    "Events",
    "EventBookings",
    "RemitCurrencies",
    "Testimonials",
    "Careers",
    "LoyaltyTransactions",
    "Vouchers",
    "Analytics",
    "User",
    "EventGalleryImages",
    "Roles",
    "OrganizerRequests",
    "LoanInquiries",
    "ContactSubmissions",
    "KirtanSaanjhVolunteers",
    "KirtanSaanjhPartners",
    "KirtanSaanjhDonations",
    "KirtanSaanjhUpdates",
    "SiteContent",
    "AuditActivities",
    "Agent",
    "AgentActivities",
    "AgentSessions",
    "MyClients",
    "ClientActivity",
  ],
  endpoints: () => ({}),
});
