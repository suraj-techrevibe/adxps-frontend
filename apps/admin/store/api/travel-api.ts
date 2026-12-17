import {
  TravelFlightBooking,
  TravelFlightDeal,
  TravelFlightDealChangeStatusPayload,
  TravelFlightDealCreatePayload,
  TravelFlightDealUpdatePayload,
  TravelPackageBooking,
} from "@workspace/types/travel";
import {
  BookingPaymentUpdatePayload,
  BookingWorkflowUpdatePayload,
} from "@workspace/types/shared";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const travelApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getTravelFlightBookings: builder.query<
      PaginatedResponse<TravelFlightBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/travel/flight-bookings?${payload}`
          : `/travel/flight-bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "TravelFlightBookings" as const,
                id,
              })),
              { type: "TravelFlightBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "TravelFlightBookings", id: "PARTIAL-LIST" }],
    }),

    getTravelFlightBookingById: builder.query<TravelFlightBooking, string>({
      query: (id) => `/travel/flight-bookings/${id}`,
      providesTags: (response) => [
        { type: "TravelFlightBookings", id: response?.id },
        { type: "TravelFlightBookings", id: "PARTIAL-LIST" },
      ],
    }),

    updateTravelFlightBookingWorkflow: builder.mutation<
      TravelFlightBooking,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/travel/flight-bookings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelFlightBookings", id: response?.id },
        { type: "TravelFlightBookings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateTravelFlightBookingPayment: builder.mutation<
      TravelFlightBooking,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/travel/flight-bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelFlightBookings", id: response?.id },
        { type: "TravelFlightBookings", id: "PARTIAL-LIST" },
      ],
    }),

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

    getTravelPackageBookings: builder.query<
      PaginatedResponse<TravelPackageBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/travel/package-bookings?${payload}`
          : `/travel/package-bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "TravelPackageBookings" as const,
                id,
              })),
              { type: "TravelPackageBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "TravelPackageBookings", id: "PARTIAL-LIST" }],
    }),

    getTravelPackageBookingById: builder.query<TravelPackageBooking, string>({
      query: (id) => `/travel/package-bookings/${id}`,
      providesTags: (response) => [
        { type: "TravelPackageBookings", id: response?.id },
        { type: "TravelPackageBookings", id: "PARTIAL-LIST" },
      ],
    }),

    updateTravelPackageBookingWorkflow: builder.mutation<
      TravelPackageBooking,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/travel/package-bookings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelPackageBookings", id: response?.id },
        { type: "TravelPackageBookings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateTravelPackageBookingPayment: builder.mutation<
      TravelPackageBooking,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/travel/package-bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "TravelPackageBookings", id: response?.id },
        { type: "TravelPackageBookings", id: "PARTIAL-LIST" },
      ],
    }),

    deleteTravelFlightDeal: builder.mutation<void, string>({
      query: (id) => ({
        url: `/travel/flight-deals/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "TravelFlightDeals", id: "PARTIAL-LIST" }],
    }),

    deleteTravelFlightBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/travel/flight-bookings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "TravelFlightBookings", id: "PARTIAL-LIST" }],
    }),

    deleteTravelPackageBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/travel/package-bookings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "TravelPackageBookings", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetTravelFlightBookingsQuery,
  useLazyGetTravelFlightBookingsQuery,
  useGetTravelFlightBookingByIdQuery,
  useLazyGetTravelFlightBookingByIdQuery,
  useUpdateTravelFlightBookingWorkflowMutation,
  useUpdateTravelFlightBookingPaymentMutation,
  useGetTravelFlightDealsQuery,
  useLazyGetTravelFlightDealsQuery,
  useGetTravelFlightDealByIdQuery,
  useLazyGetTravelFlightDealByIdQuery,
  useCreateTravelFlightDealMutation,
  useUpdateTravelFlightDealMutation,
  useChangeTravelFlightDealStatusMutation,
  useGetTravelPackageBookingsQuery,
  useLazyGetTravelPackageBookingsQuery,
  useGetTravelPackageBookingByIdQuery,
  useLazyGetTravelPackageBookingByIdQuery,
  useUpdateTravelPackageBookingWorkflowMutation,
  useUpdateTravelPackageBookingPaymentMutation,
  useDeleteTravelFlightDealMutation,
  useDeleteTravelFlightBookingMutation,
  useDeleteTravelPackageBookingMutation,
} = travelApi;
