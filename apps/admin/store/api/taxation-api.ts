import {
  BookingPaymentUpdatePayload,
  BookingWorkflowUpdatePayload,
} from "@workspace/types/shared";
import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { TaxExpertBooking, TaxFiling } from "@workspace/types/taxation";

const taxationApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getTaxFilings: builder.query<PaginatedResponse<TaxFiling>, string | void>({
      query: (payload) => ({
        url: payload ? `/taxation/filings?${payload}` : `/taxation/filings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "TaxFilings" as const,
                id,
              })),
              { type: "TaxFilings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "TaxFilings", id: "PARTIAL-LIST" }],
    }),

    getTaxFilingById: builder.query<TaxFiling, string>({
      query: (id) => `/taxation/filings/${id}`,
      providesTags: (response) => [
        { type: "TaxFilings", id: response?.id },
        { type: "TaxFilings", id: "PARTIAL-LIST" },
      ],
    }),

    updateTaxFilingWorkflow: builder.mutation<
      TaxFiling,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/taxation/filings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxFilings", id: response?.id },
        { type: "TaxFilings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateTaxFilingPayment: builder.mutation<
      TaxFiling,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/taxation/filings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxFilings", id: response?.id },
        { type: "TaxFilings", id: "PARTIAL-LIST" },
      ],
    }),

    getTaxExpertBookings: builder.query<
      PaginatedResponse<TaxExpertBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/taxation/expert-bookings?${payload}`
          : `/taxation/expert-bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "TaxExpertBookings" as const,
                id,
              })),
              { type: "TaxExpertBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "TaxExpertBookings", id: "PARTIAL-LIST" }],
    }),

    getTaxExpertBookingById: builder.query<TaxExpertBooking, string>({
      query: (id) => `/taxation/expert-bookings/${id}`,
      providesTags: (response) => [
        { type: "TaxExpertBookings", id: response?.id },
        { type: "TaxExpertBookings", id: "PARTIAL-LIST" },
      ],
    }),

    updateTaxExpertBookingWorkflow: builder.mutation<
      TaxExpertBooking,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/taxation/expert-bookings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxExpertBookings", id: response?.id },
        { type: "TaxExpertBookings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateTaxExpertBookingPayment: builder.mutation<
      TaxExpertBooking,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/taxation/expert-bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxExpertBookings", id: response?.id },
        { type: "TaxExpertBookings", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetTaxFilingsQuery,
  useLazyGetTaxFilingsQuery,
  useGetTaxFilingByIdQuery,
  useLazyGetTaxFilingByIdQuery,
  useUpdateTaxFilingWorkflowMutation,
  useUpdateTaxFilingPaymentMutation,
  useGetTaxExpertBookingsQuery,
  useLazyGetTaxExpertBookingsQuery,
  useGetTaxExpertBookingByIdQuery,
  useLazyGetTaxExpertBookingByIdQuery,
  useUpdateTaxExpertBookingWorkflowMutation,
  useUpdateTaxExpertBookingPaymentMutation,
} = taxationApi;
