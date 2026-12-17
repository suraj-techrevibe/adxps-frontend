import {
  ConsultAppointmentBooking,
  ConsultAppointmentBookingCreatePayload,
  ConsultInstructorBooking,
  ConsultInstructorBookingCreatePayload,
} from "@workspace/types/consult";
import { apiSlice } from "@workspace/store/api-slice";
import { EmptyResponse } from "@workspace/types/response";

const consultApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createAppointmentBooking: builder.mutation<
      ConsultAppointmentBooking,
      ConsultAppointmentBookingCreatePayload
    >({
      query: (body) => ({
        url: "/consult/appointment-bookings",
        method: "POST",
        body,
      }),
    }),

    createInstructorBooking: builder.mutation<
      ConsultInstructorBooking,
      ConsultInstructorBookingCreatePayload
    >({
      query: (body) => ({
        url: "/consult/instructor-bookings",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useCreateAppointmentBookingMutation,
  useCreateInstructorBookingMutation,
} = consultApi;
