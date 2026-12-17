import { apiSlice } from "@workspace/store/api-slice";
import { EmptyResponse } from "@workspace/types/response";
import { ContactFormValues } from "@/schemas/contact-schema";

const contactApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitInquiry: builder.mutation<EmptyResponse, ContactFormValues>({
      query: (body) => ({
        url: "/inquiry",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSubmitInquiryMutation } = contactApi;
