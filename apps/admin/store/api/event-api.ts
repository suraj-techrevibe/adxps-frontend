import {
  EventBooking,
  EventBookingChangePaymentPayload,
  EventBookingCreatePayload,
  EventBookingTicketStatusEnum,
  EventChangeStatusPayload,
  EventCreatePayload,
  EventEOMPayload,
  EventFeaturePayload,
  EventGalleryImage,
  EventGalleryImageAddPayload,
  EventGalleryImageReorderPayload,
  EventGalleryImagesReorderPayload,
  EventGalleryImageUpdatePayload,
  EventInfo,
  EventManagementUser,
  EventTicketChangeStatusPayload,
  EventTicketVerifyPayload,
  EventUpdatePayload,
  EventPromotion,
  EventPromotionCreatePayload,
  EventPromotionStatusEnum,
  EventPromotionAnalytics,
} from "@workspace/types/event";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

export interface EventBookingChargeStats {
  transactionCount: number;
  grossAmount: number;
  stripeProcessingFee: number;
  gstAmount: number;
  platformFeeAmount: number;
  netAmount: number;
}

export interface OrganizerRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organizationName: string;
  organizationType: string;
  eventsPerYear: string;
  website?: string;
  eventsDescription?: string;
  additionalInfo?: string;
  rejectionReason?: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

const eventApi = apiSlice.injectEndpoints({
  overrideExisting: true,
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
      invalidatesTags: [{ type: "Events", id: "PARTIAL-LIST" }],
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
      ],
    }),

    featureEvent: builder.mutation<EventInfo, EventFeaturePayload>({
      query: (payload) => ({
        url: `/events/${payload.id}/feature`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    setEventEOM: builder.mutation<EventInfo, EventEOMPayload>({
      query: (payload) => ({
        url: `/events/${payload.id}/feature`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    getEventBookings: builder.query<
      PaginatedResponse<EventBooking> & {
        ticketStatusCounts?: Record<string, number>;
        chargeStats?: EventBookingChargeStats;
      },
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

    getPromotions: builder.query<PaginatedResponse<EventPromotion>, string | void>({
      query: (payload) => ({ url: payload ? `/events/promotions?${payload}` : "/events/promotions" }),
      providesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),

    getPromotionAnalytics: builder.query<EventPromotionAnalytics, string | void>({
      query: (payload) => ({ url: payload ? `/events/promotions/analytics?${payload}` : "/events/promotions/analytics" }),
      providesTags: [{ type: "EventPromotions", id: "ANALYTICS" }],
    }),

    createPromotion: builder.mutation<EventPromotion, EventPromotionCreatePayload>({
      query: ({ eventId, body }) => ({ url: `/events/${eventId}/promotions`, method: "POST", body }),
      invalidatesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),

    changePromotionStatus: builder.mutation<EventPromotion, { eventId: string; promotionId: string; status: EventPromotionStatusEnum }>({
      query: ({ eventId, promotionId, status }) => ({
        url: `/events/${eventId}/promotions/${promotionId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),

    getEventBookingById: builder.query<EventBooking, string>({
      query: (id) => `/events/bookings/${id}`,
      providesTags: (response) => [
        { type: "EventBookings", id: response?.id },
        { type: "EventBookings", id: "PARTIAL-LIST" },
      ],
    }),

    inviteGuestToEvent: builder.mutation<
      EventBooking,
      {
        eventId: string;
        body: { email: string; name?: string; phone?: string };
      }
    >({
      query: ({ eventId, body }) => ({
        url: `/events/${eventId}/invite-guest`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventBookings", id: "PARTIAL-LIST" }],
    }),

    createEventBooking: builder.mutation<
      EventBooking,
      EventBookingCreatePayload
    >({
      query: (payload) => ({
        url: `/events/${payload.eventId}/book`,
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

    // Event User Management
    getEventManagementUsers: builder.query<EventManagementUser[], string>({
      query: (eventId) => `/events/${eventId}/management-users`,
      providesTags: (response) =>
        response
          ? [
              ...response.map(({ userId }) => ({
                type: "EventManagementUsers" as const,
                id: userId,
              })),
              { type: "EventManagementUsers", id: "PARTIAL-LIST" },
            ]
          : [{ type: "EventManagementUsers", id: "PARTIAL-LIST" }],
    }),

    assignUserToEvent: builder.mutation<
      EventManagementUser,
      { eventId: string; userId: string; role: string }
    >({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/management-users`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventManagementUsers", id: "PARTIAL-LIST" }],
    }),

    removeUserFromEvent: builder.mutation<
      void,
      { eventId: string; userId: string }
    >({
      query: ({ eventId, userId }) => ({
        url: `/events/${eventId}/management-users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "EventManagementUsers", id: "PARTIAL-LIST" }],
    }),

    // Event Gallery Images
    getEventGalleryImages: builder.query<
      PaginatedResponse<EventGalleryImage>,
      string | void
    >({
      query: (params) => ({
        url: params ? `/events/gallery?${params}` : `/events/gallery`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "EventGalleryImages" as const,
                id,
              })),
              { type: "EventGalleryImages", id: "PARTIAL-LIST" },
            ]
          : [{ type: "EventGalleryImages", id: "PARTIAL-LIST" }],
    }),

    addEventGalleryImage: builder.mutation<
      EventGalleryImage,
      EventGalleryImageAddPayload
    >({
      query: (body) => ({
        url: `/events/gallery`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventGalleryImages", id: "PARTIAL-LIST" }],
    }),

    updateEventGalleryImage: builder.mutation<
      EventGalleryImage,
      EventGalleryImageUpdatePayload
    >({
      query: ({ id, body }) => ({
        url: `/events/gallery/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_, __, arg) => [
        { type: "EventGalleryImages", id: arg.id },
        { type: "EventGalleryImages", id: "PARTIAL-LIST" },
      ],
    }),

    reorderEventGalleryImage: builder.mutation<
      EventGalleryImage,
      EventGalleryImageReorderPayload
    >({
      query: ({ id, body }) => ({
        url: `/events/gallery/${id}/reorder`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [{ type: "EventGalleryImages", id: "PARTIAL-LIST" }],
    }),

    reorderEventGalleryImages: builder.mutation<
      EventGalleryImage[],
      EventGalleryImagesReorderPayload
    >({
      query: (body) => ({
        url: `/events/gallery/reorder`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [{ type: "EventGalleryImages", id: "PARTIAL-LIST" }],
    }),

    deleteEventGalleryImage: builder.mutation<void, string>({
      query: (id) => ({
        url: `/events/gallery/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "EventGalleryImages", id: "PARTIAL-LIST" }],
    }),

    approveEvent: builder.mutation<EventInfo, string>({
      query: (eventId) => ({
        url: `/events/${eventId}/approve`,
        method: "PATCH",
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    rejectEvent: builder.mutation<EventInfo, string>({
      query: (eventId) => ({
        url: `/events/${eventId}/reject`,
        method: "PATCH",
      }),
      invalidatesTags: (response) => [
        { type: "Events", id: response?.id },
        { type: "Events", id: "PARTIAL-LIST" },
      ],
    }),

    getOrganizerRequests: builder.query<PaginatedResponse<OrganizerRequest>, string | void>({
      query: (params) => ({
        url: params ? `/organizer-requests?${params}` : `/organizer-requests`,
      }),
      providesTags: [{ type: "OrganizerRequests", id: "LIST" }],
    }),

    getOrganizerRequestById: builder.query<{ data: OrganizerRequest }, string>({
      query: (requestId) => `/organizer-requests/${requestId}`,
      providesTags: (_, __, requestId) => [
        { type: "OrganizerRequests", id: requestId },
      ],
    }),

    approveOrganizerRequest: builder.mutation<OrganizerRequest, string>({
      query: (requestId) => ({
        url: `/organizer-requests/${requestId}/approve`,
        method: "PATCH",
      }),
      invalidatesTags: [{ type: "OrganizerRequests", id: "LIST" }],
    }),

    rejectOrganizerRequest: builder.mutation<
      OrganizerRequest,
      { requestId: string; rejectionReason: string }
    >({
      query: ({ requestId, rejectionReason }) => ({
        url: `/organizer-requests/${requestId}/reject`,
        method: "PATCH",
        body: { rejectionReason },
      }),
      invalidatesTags: [{ type: "OrganizerRequests", id: "LIST" }],
    }),

    deleteEvent: builder.mutation<void, string>({
      query: (id) => ({
        url: `/events/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Events", id: "PARTIAL-LIST" }],
    }),

    deleteEventBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/events/bookings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "EventBookings", id: "PARTIAL-LIST" }],
    }),

    deleteOrganizerRequest: builder.mutation<void, string>({
      query: (id) => ({
        url: `/organizer-requests/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: "OrganizerRequests" as any, id: "LIST" },
        { type: "OrganizerRequests", id: "PARTIAL-LIST" },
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
  useFeatureEventMutation,
  useSetEventEOMMutation,
  useGetEventBookingsQuery,
  useLazyGetEventBookingsQuery,
  useGetEventBookingByIdQuery,
  useLazyGetEventBookingByIdQuery,
  useCreateEventBookingMutation,
  useInviteGuestToEventMutation,
  useChangeEventBookingPaymentByIdMutation,
  useChangeEventTicketStatusByIdMutation,
  useVerifyEventTicketByIdMutation,
  useGetEventManagementUsersQuery,
  useAssignUserToEventMutation,
  useRemoveUserFromEventMutation,
  useGetEventGalleryImagesQuery,
  useLazyGetEventGalleryImagesQuery,
  useAddEventGalleryImageMutation,
  useUpdateEventGalleryImageMutation,
  useReorderEventGalleryImageMutation,
  useReorderEventGalleryImagesMutation,
  useDeleteEventGalleryImageMutation,
  useApproveEventMutation,
  useRejectEventMutation,
  useGetOrganizerRequestsQuery,
  useLazyGetOrganizerRequestsQuery,
  useGetOrganizerRequestByIdQuery,
  useApproveOrganizerRequestMutation,
  useRejectOrganizerRequestMutation,
  useDeleteEventMutation,
  useDeleteEventBookingMutation,
  useDeleteOrganizerRequestMutation,
  useGetPromotionsQuery,
  useGetPromotionAnalyticsQuery,
  useCreatePromotionMutation,
  useChangePromotionStatusMutation,
} = eventApi;
