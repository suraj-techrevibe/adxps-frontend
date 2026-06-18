import {
  TaxExpertBooking,
  TaxExpertBookingCreatePayload,
  TaxFiling,
  TaxFilingCreatePayload,
  LoanInquiry,
  LoanInquiryCreatePayload,
} from "@workspace/types/taxation";
import {
  ContactSubmission,
  ContactSubmissionCreatePayload,
} from "@workspace/types/inquiry";
import { apiSlice } from "@/store/slices/api-slice";

const taxationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createTaxFiling: builder.mutation<TaxFiling, TaxFilingCreatePayload>({
      query: (body) => ({
        url: "/taxation/filings",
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

    createLoanInquiry: builder.mutation<
      LoanInquiry,
      LoanInquiryCreatePayload
    >({
      query: (body) => ({
        url: "/taxation/loan-inquiries",
        method: "POST",
        body,
      }),
    }),

    createContactSubmission: builder.mutation<
      ContactSubmission,
      ContactSubmissionCreatePayload
    >({
      query: (body) => ({
        url: "/contact-submissions",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useCreateTaxFilingMutation,
  useCreateTaxExpertBookingMutation,
  useCreateLoanInquiryMutation,
  useCreateContactSubmissionMutation,
} = taxationApi;
