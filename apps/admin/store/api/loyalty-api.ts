import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { ModifiedLoyaltyTransaction } from "@workspace/types/loyalty";

const loyaltyApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getLoyaltyTransactions: builder.query<
      PaginatedResponse<ModifiedLoyaltyTransaction>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/loyalty/transactions?${payload}`
          : `/loyalty/transactions`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "LoyaltyTransactions" as const,
                id,
              })),
              { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
            ]
          : [{ type: "LoyaltyTransactions", id: "PARTIAL-LIST" }],
    }),

    deleteLoyaltyTransaction: builder.mutation<void, string>({
      query: (id) => ({
        url: `/loyalty/transactions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "LoyaltyTransactions", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetLoyaltyTransactionsQuery,
  useLazyGetLoyaltyTransactionsQuery,
  useDeleteLoyaltyTransactionMutation,
} = loyaltyApi;
