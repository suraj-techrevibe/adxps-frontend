import {
  EventBooking,
  EventCreatePayload,
  EventGalleryImage,
  EventInfo,
  PublicTicketResponse,
  EventTicketsCheckoutPayload,
  EventTicketsCheckoutResponse,
  ReserveFreeEventPayload,
  EventManagementUser,
  EventRoleKey,
  EventAccess,
  EventTeamMember,
  EventPromotionValidationResponse,
  EventPromotion,
  EventPromotionCreatePayload,
  EventPromotionStatusEnum,
  EventPromotionAnalytics,
} from "@workspace/types/event";
import {
  CustomPriceCheckoutPayload,
  CustomPriceCheckoutResponse,
} from "@workspace/types/event";
import { OrganizerFormData } from "@/schemas/organizer-form";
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

const eventApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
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
      },
    ),

    getEventById: builder.query<EventInfo, string>({
      query: (slug) => `/events/public/${slug}`,
      providesTags: (response) => [
        { type: "PublicEvents", id: response?.id },
        { type: "PublicEvents", id: "PARTIAL-LIST" },
      ],
    }),

    getPublicTicket: builder.query<PublicTicketResponse, string>({
      query: (ticketToken) =>
        `/events/public/tickets/${encodeURIComponent(ticketToken)}`,
    }),

    checkoutEventTickets: builder.mutation<
      EventTicketsCheckoutResponse,
      EventTicketsCheckoutPayload
    >({
      query: (payload) => ({
        url: `/events/public/${payload.slug}/checkout`,
        method: "POST",
        body: payload.body,
      }),
    }),

    validatePromotion: builder.mutation<
      EventPromotionValidationResponse,
      {
        slug: string;
        body: {
          code: string;
          tickets: Array<{ variant: string; quantity: number }>;
        };
      }
    >({
      query: ({ slug, body }) => ({
        url: `/events/public/${slug}/promotions/validate`,
        method: "POST",
        body,
      }),
    }),

    reserveFreeEvent: builder.mutation<EventBooking, ReserveFreeEventPayload>({
      query: (payload) => ({
        url: `/events/public/${payload.slug}/free-reserve`,
        method: "POST",
        body: payload.body,
      }),
    }),

    getPublicGalleryImages: builder.query<EventGalleryImage[], void>({
      query: () => `/events/public/gallery`,
      providesTags: [{ type: "PublicGalleryImages", id: "LIST" }],
    }),

    customPriceCheckout: builder.mutation<
      CustomPriceCheckoutResponse,
      CustomPriceCheckoutPayload
    >({
      query: (payload) => ({
        url: `/events/public/${payload.slug}/custom-checkout`,
        method: "POST",
        body: payload.body,
      }),
    }),

    submitOrganizerRequest: builder.mutation<void, OrganizerFormData>({
      query: (body) => ({
        url: "/organizer-requests",
        method: "POST",
        body,
      }),
    }),

    // ── Organiser (authenticated)
    getMyEvents: builder.query<PaginatedResponse<EventInfo>, string | void>({
      query: (qs) => ({ url: qs ? `/events?${qs}` : `/events` }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "MyEvents" as const,
                id,
              })),
              { type: "MyEvents", id: "PARTIAL-LIST" },
            ]
          : [{ type: "MyEvents", id: "PARTIAL-LIST" }],
    }),
    getMyTeams: builder.query<
      { results: EventTeamMember[]; totalResults: number },
      void
    >({
      query: () => "/events/teams",
    }),

    getManagedEventById: builder.query<EventInfo, string>({
      query: (eventId) => `/events/${eventId}`,
      providesTags: (_response, _error, eventId) => [
        { type: "MyEvents", id: eventId },
      ],
    }),

    createEvent: builder.mutation<EventInfo, EventCreatePayload>({
      query: (body) => ({ url: "/events", method: "POST", body }),
      invalidatesTags: [{ type: "MyEvents", id: "PARTIAL-LIST" }],
    }),

    submitEventForReview: builder.mutation<EventInfo, string>({
      query: (eventId) => ({
        url: `/events/${eventId}/submit-review`,
        method: "PATCH",
      }),
      invalidatesTags: [{ type: "MyEvents", id: "PARTIAL-LIST" }],
    }),

    getEventManagementUsers: builder.query<EventManagementUser[], string>({
      query: (eventId) => `/events/${eventId}/management-users`,
      providesTags: [{ type: "EventManagementUsers", id: "LIST" }],
    }),

    getEventAccess: builder.query<EventAccess, string>({
      query: (eventId) => `/events/${eventId}/access`,
    }),

    assignUserToEvent: builder.mutation<
      EventManagementUser,
      { eventId: string; userId: string; role: EventRoleKey }
    >({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/management-users`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventManagementUsers", id: "LIST" }],
    }),

    inviteUserToEvent: builder.mutation<
      EventManagementUser,
      { eventId: string; email: string; role: EventRoleKey }
    >({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/management-users/invite`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventManagementUsers", id: "LIST" }],
    }),

    removeUserFromEvent: builder.mutation<
      void,
      { eventId: string; userId: string }
    >({
      query: ({ eventId, userId }) => ({
        url: `/events/${eventId}/management-users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "EventManagementUsers", id: "LIST" }],
    }),

    getMyBookings: builder.query<
      PaginatedResponse<EventBooking> & {
        ticketStatusCounts?: Record<string, number>;
        paymentStatusCounts?: Record<string, number>;
        chargeStats?: EventBookingChargeStats;
      },
      string | void
    >({
      query: (qs) => ({
        url: qs ? `/events/bookings?${qs}` : `/events/bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "MyBookings" as const,
                id,
              })),
              { type: "MyBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "MyBookings", id: "PARTIAL-LIST" }],
    }),

    getPromotions: builder.query<
      PaginatedResponse<EventPromotion>,
      string | void
    >({
      query: (qs) => ({
        url: qs ? `/events/promotions?${qs}` : "/events/promotions",
      }),
      providesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),

    getPromotionAnalytics: builder.query<
      EventPromotionAnalytics,
      string | void
    >({
      query: (qs) => ({
        url: qs
          ? `/events/promotions/analytics?${qs}`
          : "/events/promotions/analytics",
      }),
      providesTags: [{ type: "EventPromotions", id: "ANALYTICS" }],
    }),

    createPromotion: builder.mutation<
      EventPromotion,
      EventPromotionCreatePayload
    >({
      query: ({ eventId, body }) => ({
        url: `/events/${eventId}/promotions`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),

    changePromotionStatus: builder.mutation<
      EventPromotion,
      { eventId: string; promotionId: string; status: EventPromotionStatusEnum }
    >({
      query: ({ eventId, promotionId, status }) => ({
        url: `/events/${eventId}/promotions/${promotionId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: [{ type: "EventPromotions", id: "LIST" }],
    }),
  }),
});

export const {
  useGetPublicEventsQuery,
  useLazyGetPublicEventsQuery,
  useGetEventByIdQuery,
  useGetPublicTicketQuery,
  useLazyGetEventByIdQuery,
  useCheckoutEventTicketsMutation,
  useValidatePromotionMutation,
  useReserveFreeEventMutation,
  useCustomPriceCheckoutMutation,
  useGetPublicGalleryImagesQuery,
  useSubmitOrganizerRequestMutation,
  useGetMyEventsQuery,
  useGetMyTeamsQuery,
  useGetManagedEventByIdQuery,
  useCreateEventMutation,
  useSubmitEventForReviewMutation,
  useGetEventManagementUsersQuery,
  useGetEventAccessQuery,
  useAssignUserToEventMutation,
  useInviteUserToEventMutation,
  useRemoveUserFromEventMutation,
  useGetMyBookingsQuery,
  useGetPromotionsQuery,
  useGetPromotionAnalyticsQuery,
  useCreatePromotionMutation,
  useChangePromotionStatusMutation,
} = eventApi;
