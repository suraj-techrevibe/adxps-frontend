import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { Voucher, VoucherChangeStatusPayload } from "@workspace/types/voucher";

const voucherApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getVouchers: builder.query<PaginatedResponse<Voucher>, string | void>({
      query: (payload) => ({
        url: payload ? `/vouchers?${payload}` : `/vouchers`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Vouchers" as const,
                id,
              })),
              { type: "Vouchers", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Vouchers", id: "PARTIAL-LIST" }],
    }),

    getVoucherById: builder.query<Voucher, string>({
      query: (id) => `/vouchers/${id}`,
      providesTags: (response) => [
        { type: "Vouchers", id: response?.id },
        { type: "Vouchers", id: "PARTIAL-LIST" },
      ],
    }),

    changeVoucherStatusById: builder.mutation<
      Voucher,
      VoucherChangeStatusPayload
    >({
      query: (payload) => ({
        url: `/vouchers/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Vouchers", id: response?.id },
        { type: "Vouchers", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetVouchersQuery,
  useLazyGetVouchersQuery,
  useGetVoucherByIdQuery,
  useLazyGetVoucherByIdQuery,
  useChangeVoucherStatusByIdMutation,
} = voucherApi;
