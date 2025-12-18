import {
  BookingPaymentUpdatePayload,
  BookingWorkflowUpdatePayload,
} from "@workspace/types/shared";
import { apiSlice } from "@/store/slices/api-slice";
import { TaxFiling } from "@workspace/types/taxation";
import { PaginatedResponse } from "@workspace/types/response";

const taxationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTaxFilings: builder.query<PaginatedResponse<TaxFiling>, string | void>({
      query: (payload) => ({
        url: payload
          ? `/taxation/tax-filings?${payload}`
          : `/taxation/tax-filings`,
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
      query: (id) => `/taxation/tax-filings/${id}`,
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
        url: `/taxation/tax-filings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxFilings", id: response?.id },
        { type: "TaxFilings", id: "PARTIAL-LIST" },
      ],
    }),

    updateTaxFilingPayment: builder.mutation<
      TaxFiling,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/taxation/tax-filings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TaxFilings", id: response?.id },
        { type: "TaxFilings", id: "PARTIAL-LIST" },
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
} = taxationApi;
