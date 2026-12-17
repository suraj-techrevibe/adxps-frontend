import { apiSlice } from "@workspace/store/api-slice";
import { EmptyResponse } from "@workspace/types/response";
import { ConsultInquirySubmitPayload } from "@workspace/types/inquiry";

const inquiryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitConsultInquiry: builder.mutation<
      EmptyResponse,
      ConsultInquirySubmitPayload
    >({
      query: (payload) => ({
        url: "/inquiry/consult",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useSubmitConsultInquiryMutation } = inquiryApi;
