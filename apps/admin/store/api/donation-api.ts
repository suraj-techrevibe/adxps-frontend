import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { Donation } from "@workspace/types/donation";

const donationApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getDonations: builder.query<
      PaginatedResponse<Donation>,
      string | void
    >({
      query: (payload) => ({
        url: payload ? `/donations?${payload}` : `/donations`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Donations" as const,
                id,
              })),
              { type: "Donations", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Donations", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const { useGetDonationsQuery, useLazyGetDonationsQuery } = donationApi;
