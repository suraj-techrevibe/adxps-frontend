import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { ModifiedLoyaltyTransaction } from "@workspace/types/loyalty";

const loyaltyApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyLoyaltyTransactions: builder.query<
      PaginatedResponse<ModifiedLoyaltyTransaction>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/loyalty/transactions/me?${payload}`
          : `/loyalty/transactions/me`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "MyLoyaltyTransactions" as const,
                id,
              })),
              { type: "MyLoyaltyTransactions", id: "PARTIAL-LIST" },
            ]
          : [{ type: "MyLoyaltyTransactions", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetMyLoyaltyTransactionsQuery,
  useLazyGetMyLoyaltyTransactionsQuery,
} = loyaltyApi;
