import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import {
  ModifiedVoucher,
  Voucher,
  VoucherChangeStatusPayload,
} from "@workspace/types/voucher";

const voucherApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getVouchers: builder.query<
      PaginatedResponse<ModifiedVoucher>,
      string | void
    >({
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

    deleteVoucher: builder.mutation<void, string>({
      query: (id) => ({
        url: `/vouchers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Vouchers", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetVouchersQuery,
  useLazyGetVouchersQuery,
  useChangeVoucherStatusByIdMutation,
  useDeleteVoucherMutation,
} = voucherApi;
