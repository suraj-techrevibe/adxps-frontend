import { Mutex } from "async-mutex";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { ApiErrorResponse } from "@workspace/types/response";

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_DOMAIN_API,
  // prepareHeaders: (headers) => {
  //   headers.set("Content-Type", "application/json");
  //   return headers;
  // },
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
        } else {
          window.location.replace(
            "/"
          );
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
    "EventPromotions",
    "EventManagementUsers",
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
    "KirtanSaanjhContent",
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
