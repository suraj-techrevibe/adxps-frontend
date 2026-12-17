import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import {
  ContentScopeEnum,
  SiteContentTypeEnum,
  SiteContent,
} from "@workspace/types/site-content";

interface SiteContentFilters {
  scope?: ContentScopeEnum;
  type?: SiteContentTypeEnum;
  isPublished?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
}

interface UpdateSiteContentPayload {
  scope: ContentScopeEnum;
  type: SiteContentTypeEnum;
  body: Omit<SiteContent, "id" | "scope" | "type" | "createdAt" | "updatedAt">;
}

interface DeleteSiteContentPayload {
  scope: ContentScopeEnum;
  type: SiteContentTypeEnum;
}

const siteContentApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getSiteContents: builder.query<
      PaginatedResponse<SiteContent>,
      SiteContentFilters | void
    >({
      query: (payload) => {
        if (!payload) return `/site-content`;
        const search = new URLSearchParams(
          Object.entries(payload)
            .filter(([, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString();
        return `/site-content?${search}`;
      },
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ scope, type }) => ({
                type: "SiteContent" as const,
                id: `${scope}|${type}`,
              })),
              { type: "SiteContent", id: "PARTIAL-LIST" },
            ]
          : [{ type: "SiteContent", id: "PARTIAL-LIST" }],
    }),

    updateSiteContent: builder.mutation<
      SiteContent,
      UpdateSiteContentPayload
    >({
      query: ({ scope, type, body }) => ({
        url: `/site-content/${scope}/${type}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { scope, type }) => [
        { type: "SiteContent", id: `${scope}|${type}` },
        { type: "SiteContent", id: "PARTIAL-LIST" },
      ],
    }),

    deleteSiteContent: builder.mutation<void, DeleteSiteContentPayload>({
      query: ({ scope, type }) => ({
        url: `/site-content/${scope}/${type}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { scope, type }) => [
        { type: "SiteContent", id: `${scope}|${type}` },
        { type: "SiteContent", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetSiteContentsQuery,
  useLazyGetSiteContentsQuery,
  useUpdateSiteContentMutation,
  useDeleteSiteContentMutation,
} = siteContentApi;
