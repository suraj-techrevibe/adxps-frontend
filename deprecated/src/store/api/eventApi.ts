import {
  EventBooking,
  EventBookingChangePaymentPayload,
  EventBookingCreatePayload,
  EventChangeStatusPayload,
  EventCreatePayload,
  EventInfo,
  EventTicketChangeStatusPayload,
  EventTicketVerifyPayload,
  EventUpdatePayload,
} from "@/types/event";
import { apiSlice } from "@/store/slices/apiSlice";
import { PaginatedResponse } from "@/types/response";

const remitApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<PaginatedResponse<EventInfo>, string | void>({
      query: (payload) => ({
        url: payload ? `/events?${payload}` : `/events`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Events" as const,
                id,
              })),
              { type: "Events", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Events", id: "PARTIAL-LIST" }],
    }),

    getEventById: builder.query<EventInfo, string>({
      query: (id) => `/events/${id}`,
      providesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    createEvent: builder.mutation<EventInfo, EventCreatePayload>({
      query: (payload) => ({
        url: "/events",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [
        { type: "Events", id: "PARTIAL-LIST" },
        { type: "PublicEvents", id: "PARTIAL-LIST" },
      ],
    }),

    updateEvent: builder.mutation<EventInfo, EventUpdatePayload>({
      query: (payload) => ({
        url: `/events/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
        { type: "PublicEvents", id: response?.slug },
        { type: "PublicEvents", id: "PARTIAL-LIST" },
      ],
    }),

    changeEventStatus: builder.mutation<EventInfo, EventChangeStatusPayload>({
      query: (payload) => ({
        url: `/events/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
        { type: "PublicEvents", id: response?.slug },
        { type: "PublicEvents", id: "PARTIAL-LIST" },
      ],
    }),

    getPublicEvents: builder.query<PaginatedResponse<EventInfo>, string | void>(
      {
        query: (payload) => ({
          url: payload ? `/events/public?${payload}` : `/events/public`,
        }),
        providesTags: (response) =>
          response
            ? [
                ...response.results.map(({ slug }) => ({
                  type: "PublicEvents" as const,
                  id: slug,
                })),
                { type: "PublicEvents", id: "PARTIAL-LIST" },
              ]
            : [{ type: "PublicEvents", id: "PARTIAL-LIST" }],
      }
    ),

    getEventBookings: builder.query<
      PaginatedResponse<EventBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload ? `/events/bookings?${payload}` : `/events/bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "EventBookings" as const,
                id,
              })),
              { type: "EventBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "EventBookings", id: "PARTIAL-LIST" }],
    }),

    getEventBookingById: builder.query<EventBooking, string>({
      query: (id) => `/events/bookings/${id}`,
      providesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
      ],
    }),

    createEventBooking: builder.mutation<
      EventBooking,
      EventBookingCreatePayload
    >({
      query: (payload) => ({
        url: `/events/${payload.eventId}/bookings`,
        method: "POST",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
        { type: "Events", id: response?.eventId },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    changeEventBookingPaymentById: builder.mutation<
      EventBooking,
      EventBookingChangePaymentPayload
    >({
      query: (payload) => ({
        url: `/events/bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
      ],
    }),

    changeEventTicketStatusById: builder.mutation<
      EventBooking,
      EventTicketChangeStatusPayload
    >({
      query: (payload) => ({
        url: `/events/bookings/tickets/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
      ],
    }),

    verifyEventTicketById: builder.mutation<
      EventBooking,
      EventTicketVerifyPayload
    >({
      query: (payload) => ({
        url: `/events/bookings/tickets/verify`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetEventsQuery,
  useLazyGetEventsQuery,
  useGetEventByIdQuery,
  useLazyGetEventByIdQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useChangeEventStatusMutation,
  useGetPublicEventsQuery,
  useLazyGetPublicEventsQuery,
  useGetEventBookingsQuery,
  useLazyGetEventBookingsQuery,
  useGetEventBookingByIdQuery,
  useLazyGetEventBookingByIdQuery,
  useCreateEventBookingMutation,
  useChangeEventBookingPaymentByIdMutation,
  useChangeEventTicketStatusByIdMutation,
  useVerifyEventTicketByIdMutation,
} = remitApi;
