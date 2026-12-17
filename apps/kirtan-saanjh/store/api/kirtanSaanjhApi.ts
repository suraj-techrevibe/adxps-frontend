import {
  KirtanSaanjhContentSectionEnum,
  KirtanSaanjhContent,
  KirtanSaanjhContentPayload,
} from "@workspace/types/kirtan-saanjh";
import { apiSlice } from "@workspace/store/api-slice";

interface CreateVolunteerPayload {
  firstName: string;
  contactNumber: string;
  email: string;
  helpArea: string;
  notes?: string;
}

interface CreatePartnerPayload {
  firstName: string;
  organisationName: string;
  email: string;
  organisationDetails: string;
  website?: string;
  partnerType: string;
  interestMessage: string;
  notes?: string;
}

interface CreateDonationCheckoutPayload {
  amount: number;
  currency?: string;
}

interface CreateDonationCheckoutResponse {
  url: string;
  sessionId: string;
}

interface CommunityUpdate {
  id: string;
  title: string;
  body: string;
  tag: string;
  image: string | null;
  externalUrl: string | null;
}

interface PaginatedResponse<T> {
  results: T[];
  totalResults: number;
  page: number;
  limit: number;
}

type ContentSectionResponse = KirtanSaanjhContent;

interface TotalRaisedResponse {
    totalRaised: number;
    raised30Days: number;
}

const kirtanSaanjhApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createVolunteer: builder.mutation<void, CreateVolunteerPayload>({
      query: (body) => ({
        url: "/kirtan-saanjh/volunteers",
        method: "POST",
        body,
      }),
    }),

    createPartner: builder.mutation<void, CreatePartnerPayload>({
      query: (body) => ({
        url: "/kirtan-saanjh/partners",
        method: "POST",
        body,
      }),
    }),

    createDonationCheckout: builder.mutation<
      CreateDonationCheckoutResponse,
      CreateDonationCheckoutPayload
    >({
      query: (body) => ({
        url: "/kirtan-saanjh/donations/checkout",
        method: "POST",
        body,
      }),
    }),

    getCommunityUpdates: builder.query<PaginatedResponse<CommunityUpdate>, void>({
      query: () => "/kirtan-saanjh/community-updates?limit=100",
    }),

    getTotalRaised: builder.query<TotalRaisedResponse, string | void>({
      query: (duration) => `/kirtan-saanjh/donations/raised${duration ? `?duration=${duration}` : ""}`,
    }),

    getSectionContent: builder.query<ContentSectionResponse, string>({
      query: (sectionId) => `/kirtan-saanjh/sections/${sectionId}`,
      providesTags: (_result, _error, sectionId) => [
        { type: "KirtanSaanjhContent", id: sectionId },
      ],
    }),

    updateSectionContent: builder.mutation<
      ContentSectionResponse,
      { sectionId: string; data: Record<string, unknown> }
    >({
      query: ({ sectionId, data }) => ({
        url: `/kirtan-saanjh/sections/${sectionId}`,
        method: "PATCH",
        body: { data },
      }),
      invalidatesTags: (_result, _error, { sectionId }) => [
        { type: "KirtanSaanjhContent", id: sectionId },
      ],
    }),
  }),
});

export const {
  useCreateVolunteerMutation,
  useCreatePartnerMutation,
  useCreateDonationCheckoutMutation,
  useGetCommunityUpdatesQuery,
  useGetTotalRaisedQuery,
  useGetSectionContentQuery,
  useUpdateSectionContentMutation,
} = kirtanSaanjhApi;
