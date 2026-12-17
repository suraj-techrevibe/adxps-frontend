import { apiSlice } from "@workspace/store/api-slice";
import { RemitCurrency } from "@workspace/types/remit";
import { PaginatedResponse } from "@workspace/types/response";

const remitApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRemitCurrencies: builder.query<
      PaginatedResponse<RemitCurrency>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/remit/currencies/public?${payload}`
          : `/remit/currencies/public`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "PublicRemitCurrencies" as const,
                id,
              })),
              { type: "PublicRemitCurrencies", id: "PARTIAL-LIST" },
            ]
          : [{ type: "PublicRemitCurrencies", id: "PARTIAL-LIST" }],
    }),

    getRemitCurrencyById: builder.query<RemitCurrency, string>({
      query: (id) => `/remit/currencies/public/${id}`,
      providesTags: (response) => [
        { type: "PublicRemitCurrencies", id: response?.id },
        { type: "PublicRemitCurrencies", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetRemitCurrenciesQuery,
  useLazyGetRemitCurrenciesQuery,
  useGetRemitCurrencyByIdQuery,
  useLazyGetRemitCurrencyByIdQuery,
} = remitApi;
