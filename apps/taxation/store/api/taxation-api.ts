import {
  TaxExpertBooking,
  TaxExpertBookingCreatePayload,
  TaxFiling,
  TaxFilingCreatePayload,
} from "@workspace/types/taxation";
import { apiSlice } from "@/store/slices/api-slice";

const taxationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createTaxFiling: builder.mutation<TaxFiling, TaxFilingCreatePayload>({
      query: (body) => ({
        url: "/taxation/tax-filings",
        method: "POST",
        body,
      }),
    }),

    createTaxExpertBooking: builder.mutation<
      TaxExpertBooking,
      TaxExpertBookingCreatePayload
    >({
      query: (body) => ({
        url: "/taxation/expert-bookings",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useCreateTaxFilingMutation, useCreateTaxExpertBookingMutation } =
  taxationApi;
