import { apiSlice } from "@workspace/store/api-slice";
import { EmptyResponse } from "@workspace/types/response";
import { TravelInquirySubmitPayload } from "@workspace/types/inquiry";

const inquiryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitTravelInquiry: builder.mutation<
      EmptyResponse,
      TravelInquirySubmitPayload
    >({
      query: (payload) => ({
        url: "/inquiry/travel",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useSubmitTravelInquiryMutation } = inquiryApi;
