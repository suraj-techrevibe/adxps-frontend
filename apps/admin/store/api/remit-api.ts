import {
  RemitCurrency,
  RemitCurrencyCreatePayload,
  RemitCurrencyUpdatePayload,
} from "@workspace/types/remit";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const remitApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getRemitCurrencies: builder.query<
      PaginatedResponse<RemitCurrency>,
      string | void
    >({
      query: (payload) => ({
        url: payload ? `/remit/currencies?${payload}` : `/remit/currencies`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "RemitCurrencies" as const,
                id,
              })),
              { type: "RemitCurrencies", id: "PARTIAL-LIST" },
            ]
          : [{ type: "RemitCurrencies", id: "PARTIAL-LIST" }],
    }),

    getRemitCurrencyById: builder.query<RemitCurrency, string>({
      query: (id) => `/remit/currencies/${id}`,
      providesTags: (response) => [
        { type: "RemitCurrencies", id: response?.id },
        { type: "RemitCurrencies", id: "PARTIAL-LIST" },
      ],
    }),

    createRemitCurrency: builder.mutation<
      RemitCurrency,
      RemitCurrencyCreatePayload
    >({
      query: (payload) => ({
        url: "/remit/currencies",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "RemitCurrencies", id: "PARTIAL-LIST" }],
    }),

    updateRemitCurrency: builder.mutation<
      RemitCurrency,
      RemitCurrencyUpdatePayload
    >({
      query: (payload) => ({
        url: `/remit/currencies/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "RemitCurrencies", id: response?.id },
        { type: "RemitCurrencies", id: "PARTIAL-LIST" },
      ],
    }),

    deleteRemitCurrency: builder.mutation<RemitCurrency, string>({
      query: (id) => ({
        url: `/remit/currencies/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: () => [{ type: "RemitCurrencies", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetRemitCurrenciesQuery,
  useLazyGetRemitCurrenciesQuery,
  useGetRemitCurrencyByIdQuery,
  useLazyGetRemitCurrencyByIdQuery,
  useCreateRemitCurrencyMutation,
  useUpdateRemitCurrencyMutation,
  useDeleteRemitCurrencyMutation,
} = remitApi;
