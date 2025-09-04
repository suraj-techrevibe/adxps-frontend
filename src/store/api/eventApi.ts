import {
  EventChangeStatusPayload,
  EventCreatePayload,
  EventInfo,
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

    getPublicEvents: builder.query<PaginatedResponse<EventInfo>, string | void>(
      {
        query: (payload) => ({
          url: payload ? `/events/public?${payload}` : `/events/public`,
        }),
        providesTags: (response) =>
          response
            ? [
                ...response.results.map(({ id }) => ({
                  type: "PublicEvents" as const,
                  id,
                })),
                { type: "PublicEvents", id: "PARTIAL-LIST" },
              ]
            : [{ type: "PublicEvents", id: "PARTIAL-LIST" }],
      }
    ),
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
} = remitApi;
