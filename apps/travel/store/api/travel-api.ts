import {
  TravelFlightBooking,
  TravelFlightBookingCreatePayload,
  TravelFlightDeal,
  TravelPackageBooking,
  TravelPackageBookingCreatePayload,
} from "@workspace/types/travel";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const travelApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTravelFlightDeals: builder.query<
      PaginatedResponse<TravelFlightDeal>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/travel/flight-deals/public?${payload}`
          : `/travel/flight-deals/public`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "PublicTravelFlightDeals" as const,
                id,
              })),
              { type: "PublicTravelFlightDeals", id: "PARTIAL-LIST" },
            ]
          : [{ type: "PublicTravelFlightDeals", id: "PARTIAL-LIST" }],
    }),

    getTravelFlightDealById: builder.query<TravelFlightDeal, string>({
      query: (id) => `/travel/flight-deals/public/${id}`,
      providesTags: (response) => [
        { type: "PublicTravelFlightDeals", id: response?.id },
        { type: "PublicTravelFlightDeals", id: "PARTIAL-LIST" },
      ],
    }),

    createFlightBooking: builder.mutation<
      TravelFlightBooking,
      TravelFlightBookingCreatePayload
    >({
      query: (payload) => ({
        url: "/travel/flight-bookings",
        method: "POST",
        body: payload,
      }),
    }),

    createPackageBooking: builder.mutation<
      TravelPackageBooking,
      TravelPackageBookingCreatePayload
    >({
      query: (payload) => ({
        url: "/travel/package-bookings",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useGetTravelFlightDealsQuery,
  useLazyGetTravelFlightDealsQuery,
  useGetTravelFlightDealByIdQuery,
  useLazyGetTravelFlightDealByIdQuery,
  useCreateFlightBookingMutation,
  useCreatePackageBookingMutation,
} = travelApi;
