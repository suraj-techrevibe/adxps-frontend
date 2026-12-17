import {
  ConvertLoyaltyPointsPayload,
  ModifiedVoucher,
  Voucher,
} from "@workspace/types/voucher";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const voucherApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyVouchers: builder.query<
      PaginatedResponse<ModifiedVoucher>,
      string | void
    >({
      query: (payload) => ({
        url: payload ? `/vouchers/me?${payload}` : `/vouchers/me`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "MyVouchers" as const,
                id,
              })),
              { type: "MyVouchers", id: "PARTIAL-LIST" },
            ]
          : [{ type: "MyVouchers", id: "PARTIAL-LIST" }],
    }),

    converLoyaltyPoints: builder.mutation<Voucher, ConvertLoyaltyPointsPayload>(
      {
        query: (payload) => ({
          url: "/vouchers/convert",
          method: "POST",
          body: payload,
        }),
        invalidatesTags: (response) => [
          { type: "MyVouchers", id: response?.id },
          { type: "MyVouchers", id: "PARTIAL-LIST" },
          "Profile",
          { type: "MyLoyaltyTransactions", id: "PARTIAL-LIST" },
        ],
      }
    ),
  }),
});

export const {
  useGetMyVouchersQuery,
  useLazyGetMyVouchersQuery,
  useConverLoyaltyPointsMutation,
} = voucherApi;
