import { apiSlice } from "@workspace/store/api-slice";
import { EmptyResponse } from "@workspace/types/response";
import { MortgageBrokerInquirySubmitPayload } from "@workspace/types/inquiry";

const inquiryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitMortgageBrokerInquiry: builder.mutation<
      EmptyResponse,
      MortgageBrokerInquirySubmitPayload
    >({
      query: (payload) => ({
        url: "/inquiry/mortgage-broker",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useSubmitMortgageBrokerInquiryMutation } = inquiryApi;
