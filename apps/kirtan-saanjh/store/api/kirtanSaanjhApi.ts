import { apiSlice } from "@/store/slices/api-slice";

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
      query: () => "/kirtan-saanjh/community-updates",
    }),
  }),
});

export const {
  useCreateVolunteerMutation,
  useCreatePartnerMutation,
  useCreateDonationCheckoutMutation,
  useGetCommunityUpdatesQuery,
} = kirtanSaanjhApi;
