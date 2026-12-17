import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { ContentScopeEnum, FAQ } from "@workspace/types/site-content";

type FaqFilters = {
  scope?: ContentScopeEnum;
  isPublished?: boolean;
  keywords?: string;
  page?: number;
  limit?: number;
};

type FaqPayload = {
  scope: ContentScopeEnum;
  legacyId: string;
  body: Pick<FAQ, "question" | "answer" | "sortOrder" | "isPublished">;
};

const faqApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFaqs: builder.query<PaginatedResponse<FAQ>, FaqFilters | void>({
      query: (payload) => {
        if (!payload) return "/faqs";
        const query = new URLSearchParams(
          Object.entries(payload)
            .filter(([, value]) => value !== undefined)
            .map(([key, value]) => [key, String(value)]),
        );
        return `/faqs?${query.toString()}`;
      },
      providesTags: [{ type: "SiteContent", id: "FAQ-LIST" }],
    }),
    upsertFaq: builder.mutation<FAQ, FaqPayload>({
      query: ({ scope, legacyId, body }) => ({
        url: `/faqs/${scope}/${legacyId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [{ type: "SiteContent", id: "FAQ-LIST" }],
    }),
    deleteFaq: builder.mutation<void, string>({
      query: (faqId) => ({ url: `/faqs/${faqId}`, method: "DELETE" }),
      invalidatesTags: [{ type: "SiteContent", id: "FAQ-LIST" }],
    }),
  }),
});

export const { useGetFaqsQuery, useUpsertFaqMutation, useDeleteFaqMutation } =
  faqApi;
