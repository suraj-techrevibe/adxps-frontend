import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import {
  KirtanSaanjhVolunteer,
  KirtanSaanjhPartner,
  KirtanSaanjhDonation,
  KirtanSaanjhWorkflowUpdatePayload,
} from "@workspace/types/kirtan-saanjh";

const kirtanSaanjhApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Volunteers
    getKirtanSaanjhVolunteers: builder.query<
      PaginatedResponse<KirtanSaanjhVolunteer>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/kirtan-saanjh/volunteers?${payload}`
          : `/kirtan-saanjh/volunteers`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "KirtanSaanjhVolunteers" as const,
                id,
              })),
              { type: "KirtanSaanjhVolunteers", id: "PARTIAL-LIST" },
            ]
          : [{ type: "KirtanSaanjhVolunteers", id: "PARTIAL-LIST" }],
    }),

    getKirtanSaanjhVolunteerById: builder.query<KirtanSaanjhVolunteer, string>({
      query: (id) => `/kirtan-saanjh/volunteers/${id}`,
      providesTags: (response) => [
        { type: "KirtanSaanjhVolunteers", id: response?.id },
        { type: "KirtanSaanjhVolunteers", id: "PARTIAL-LIST" },
      ],
    }),

    updateKirtanSaanjhVolunteerWorkflow: builder.mutation<
      KirtanSaanjhVolunteer,
      { id: string; body: KirtanSaanjhWorkflowUpdatePayload }
    >({
      query: (payload) => ({
        url: `/kirtan-saanjh/volunteers/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "KirtanSaanjhVolunteers", id: response?.id },
        { type: "KirtanSaanjhVolunteers", id: "PARTIAL-LIST" },
      ],
    }),

    deleteKirtanSaanjhVolunteer: builder.mutation<void, string>({
      query: (id) => ({
        url: `/kirtan-saanjh/volunteers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "KirtanSaanjhVolunteers", id: "PARTIAL-LIST" }],
    }),

    // Partners
    getKirtanSaanjhPartners: builder.query<
      PaginatedResponse<KirtanSaanjhPartner>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/kirtan-saanjh/partners?${payload}`
          : `/kirtan-saanjh/partners`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "KirtanSaanjhPartners" as const,
                id,
              })),
              { type: "KirtanSaanjhPartners", id: "PARTIAL-LIST" },
            ]
          : [{ type: "KirtanSaanjhPartners", id: "PARTIAL-LIST" }],
    }),

    getKirtanSaanjhPartnerById: builder.query<KirtanSaanjhPartner, string>({
      query: (id) => `/kirtan-saanjh/partners/${id}`,
      providesTags: (response) => [
        { type: "KirtanSaanjhPartners", id: response?.id },
        { type: "KirtanSaanjhPartners", id: "PARTIAL-LIST" },
      ],
    }),

    updateKirtanSaanjhPartnerWorkflow: builder.mutation<
      KirtanSaanjhPartner,
      { id: string; body: KirtanSaanjhWorkflowUpdatePayload }
    >({
      query: (payload) => ({
        url: `/kirtan-saanjh/partners/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "KirtanSaanjhPartners", id: response?.id },
        { type: "KirtanSaanjhPartners", id: "PARTIAL-LIST" },
      ],
    }),

    deleteKirtanSaanjhPartner: builder.mutation<void, string>({
      query: (id) => ({
        url: `/kirtan-saanjh/partners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "KirtanSaanjhPartners", id: "PARTIAL-LIST" }],
    }),

    // Donations
    getKirtanSaanjhDonations: builder.query<
      PaginatedResponse<KirtanSaanjhDonation>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/kirtan-saanjh/donations?${payload}`
          : `/kirtan-saanjh/donations`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "KirtanSaanjhDonations" as const,
                id,
              })),
              { type: "KirtanSaanjhDonations", id: "PARTIAL-LIST" },
            ]
          : [{ type: "KirtanSaanjhDonations", id: "PARTIAL-LIST" }],
    }),

    getKirtanSaanjhDonationById: builder.query<KirtanSaanjhDonation, string>({
      query: (id) => `/kirtan-saanjh/donations/${id}`,
      providesTags: (response) => [
        { type: "KirtanSaanjhDonations", id: response?.id },
        { type: "KirtanSaanjhDonations", id: "PARTIAL-LIST" },
      ],
    }),

    deleteKirtanSaanjhDonation: builder.mutation<void, string>({
      query: (id) => ({
        url: `/kirtan-saanjh/donations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "KirtanSaanjhDonations", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetKirtanSaanjhVolunteersQuery,
  useLazyGetKirtanSaanjhVolunteersQuery,
  useGetKirtanSaanjhVolunteerByIdQuery,
  useLazyGetKirtanSaanjhVolunteerByIdQuery,
  useUpdateKirtanSaanjhVolunteerWorkflowMutation,
  useDeleteKirtanSaanjhVolunteerMutation,
  useGetKirtanSaanjhPartnersQuery,
  useLazyGetKirtanSaanjhPartnersQuery,
  useGetKirtanSaanjhPartnerByIdQuery,
  useLazyGetKirtanSaanjhPartnerByIdQuery,
  useUpdateKirtanSaanjhPartnerWorkflowMutation,
  useDeleteKirtanSaanjhPartnerMutation,
  useGetKirtanSaanjhDonationsQuery,
  useLazyGetKirtanSaanjhDonationsQuery,
  useGetKirtanSaanjhDonationByIdQuery,
  useLazyGetKirtanSaanjhDonationByIdQuery,
  useDeleteKirtanSaanjhDonationMutation,
} = kirtanSaanjhApi;
