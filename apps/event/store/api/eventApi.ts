import {
  EventBooking,
  EventGalleryImage,
  EventInfo,
  EventTicketsCheckoutPayload,
  EventTicketsCheckoutResponse,
  ReserveFreeEventPayload,
} from "@workspace/types/event";
import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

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
      }
    ),

    getEventById: builder.query<EventInfo, string>({
      query: (slug) => `/events/public/${slug}`,
      providesTags: (response) => [
        { type: "PublicEvents", id: response?.id },
        { type: "PublicEvents", id: "PARTIAL-LIST" },
      ],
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
  }),
});

export const {
  useGetPublicEventsQuery,
  useLazyGetPublicEventsQuery,
  useGetEventByIdQuery,
  useLazyGetEventByIdQuery,
  useCheckoutEventTicketsMutation,
  useReserveFreeEventMutation,
  useGetPublicGalleryImagesQuery,
} = eventApi;
