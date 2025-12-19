import {
  ConsultAppointmentBooking,
  ConsultAppointmentBookingCreatePayload,
  ConsultInstructorBooking,
  ConsultInstructorBookingCreatePayload,
} from "@workspace/types/consult";
import { apiSlice } from "@/store/slices/api-slice";
import { EmptyResponse } from "@workspace/types/response";

const consultApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createAppointmentBooking: builder.mutation<
      ConsultAppointmentBooking,
      ConsultAppointmentBookingCreatePayload
    >({
      query: (body) => ({
        url: "/consult/appointment-booking",
        method: "POST",
        body,
      }),
    }),

    createInstructorBooking: builder.mutation<
      ConsultInstructorBooking,
      ConsultInstructorBookingCreatePayload
    >({
      query: (body) => ({
        url: "/consult/instructor-booking",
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
