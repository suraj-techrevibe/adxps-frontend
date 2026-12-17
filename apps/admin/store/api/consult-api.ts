import {
  BookingPaymentUpdatePayload,
  BookingWorkflowUpdatePayload,
} from "@workspace/types/shared";
import {
  ConsultAppointmentBooking,
  ConsultInstructorBooking,
} from "@workspace/types/consult";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const consultApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getConsultAppointmentBookings: builder.query<
      PaginatedResponse<ConsultAppointmentBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/consult/appointment-bookings?${payload}`
          : `/consult/appointment-bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "ConsultAppointmentBookings" as const,
                id,
              })),
              { type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" }],
    }),

    getConsultAppointmentBookingById: builder.query<
      ConsultAppointmentBooking,
      string
    >({
      query: (id) => `/consult/appointment-bookings/${id}`,
      providesTags: (response) => [
        { type: "ConsultAppointmentBookings", id: response?.id },
        { type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" },
      ],
    }),

    updateConsultAppointmentBookingWorkflow: builder.mutation<
      ConsultAppointmentBooking,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/consult/appointment-bookings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "ConsultAppointmentBookings", id: response?.id },
        { type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateConsultAppointmentBookingPayment: builder.mutation<
      ConsultAppointmentBooking,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/consult/appointment-bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "ConsultAppointmentBookings", id: response?.id },
        { type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" },
      ],
    }),

    getConsultInstructorBookings: builder.query<
      PaginatedResponse<ConsultInstructorBooking>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/consult/instructor-bookings?${payload}`
          : `/consult/instructor-bookings`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "ConsultInstructorBookings" as const,
                id,
              })),
              { type: "ConsultInstructorBookings", id: "PARTIAL-LIST" },
            ]
          : [{ type: "ConsultInstructorBookings", id: "PARTIAL-LIST" }],
    }),

    getConsultInstructorBookingById: builder.query<
      ConsultInstructorBooking,
      string
    >({
      query: (id) => `/consult/instructor-bookings/${id}`,
      providesTags: (response) => [
        { type: "ConsultInstructorBookings", id: response?.id },
        { type: "ConsultInstructorBookings", id: "PARTIAL-LIST" },
      ],
    }),

    updateConsultInstructorBookingWorkflow: builder.mutation<
      ConsultInstructorBooking,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/consult/instructor-bookings/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "ConsultInstructorBookings", id: response?.id },
        { type: "ConsultInstructorBookings", id: "PARTIAL-LIST" },
        { type: "LoyaltyTransactions", id: "PARTIAL-LIST" },
        ...(response?.userId
          ? [
              { type: "Users" as const, id: response.userId },
              { type: "Users" as const, id: "PARTIAL-LIST" },
            ]
          : []),
      ],
    }),

    updateConsultInstructorBookingPayment: builder.mutation<
      ConsultInstructorBooking,
      BookingPaymentUpdatePayload
    >({
      query: (payload) => ({
        url: `/consult/instructor-bookings/${payload.id}/payment`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "ConsultInstructorBookings", id: response?.id },
        { type: "ConsultInstructorBookings", id: "PARTIAL-LIST" },
      ],
    }),

    deleteConsultAppointmentBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/consult/appointment-bookings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "ConsultAppointmentBookings", id: "PARTIAL-LIST" }],
    }),

    deleteConsultInstructorBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/consult/instructor-bookings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "ConsultInstructorBookings", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetConsultAppointmentBookingsQuery,
  useLazyGetConsultAppointmentBookingsQuery,
  useGetConsultAppointmentBookingByIdQuery,
  useLazyGetConsultAppointmentBookingByIdQuery,
  useUpdateConsultAppointmentBookingWorkflowMutation,
  useUpdateConsultAppointmentBookingPaymentMutation,
  useGetConsultInstructorBookingsQuery,
  useLazyGetConsultInstructorBookingsQuery,
  useGetConsultInstructorBookingByIdQuery,
  useLazyGetConsultInstructorBookingByIdQuery,
  useUpdateConsultInstructorBookingWorkflowMutation,
  useUpdateConsultInstructorBookingPaymentMutation,
  useDeleteConsultAppointmentBookingMutation,
  useDeleteConsultInstructorBookingMutation,
} = consultApi;
