import {
  TravelFlightDeal,
  TravelFlightDealChangeStatusPayload,
  TravelFlightDealCreatePayload,
  TravelFlightDealUpdatePayload,
} from "@workspace/types/travel";
import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const travelApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTravelFlightDeals: builder.query<
      PaginatedResponse<TravelFlightDeal>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/travel/flight-deals?${payload}`
          : `/travel/flight-deals`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "TravelFlightDeals" as const,
                id,
              })),
              { type: "TravelFlightDeals", id: "PARTIAL-LIST" },
            ]
          : [{ type: "TravelFlightDeals", id: "PARTIAL-LIST" }],
    }),

    getTravelFlightDealById: builder.query<TravelFlightDeal, string>({
      query: (id) => `/travel/flight-deals/${id}`,
      providesTags: (response) => [
        { type: "TravelFlightDeals", id: response?.id },
        { type: "TravelFlightDeals", id: "PARTIAL-LIST" },
      ],
    }),

    createTravelFlightDeal: builder.mutation<
      TravelFlightDeal,
      TravelFlightDealCreatePayload
    >({
      query: (payload) => ({
        url: "/travel/flight-deals",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "TravelFlightDeals", id: "PARTIAL-LIST" }],
    }),

    updateTravelFlightDeal: builder.mutation<
      TravelFlightDeal,
      TravelFlightDealUpdatePayload
    >({
      query: (payload) => ({
        url: `/travel/flight-deals/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelFlightDeals", id: response?.id },
        { type: "TravelFlightDeals", id: "PARTIAL-LIST" },
      ],
    }),

    changeTravelFlightDealStatus: builder.mutation<
      TravelFlightDeal,
      TravelFlightDealChangeStatusPayload
    >({
      query: (payload) => ({
        url: `/travel/flight-deals/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelFlightDeals", id: response?.id },
        { type: "TravelFlightDeals", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetTravelFlightDealsQuery,
  useLazyGetTravelFlightDealsQuery,
  useGetTravelFlightDealByIdQuery,
  useLazyGetTravelFlightDealByIdQuery,
  useCreateTravelFlightDealMutation,
  useUpdateTravelFlightDealMutation,
  useChangeTravelFlightDealStatusMutation,
} = travelApi;
