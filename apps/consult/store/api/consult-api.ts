import {
  ConsultAppointmentBooking,
  ConsultAppointmentBookingCreatePayload,
  ConsultInquirySubmitPayload,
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

    submitInquiry: builder.mutation<EmptyResponse, ConsultInquirySubmitPayload>(
      {
        query: (payload) => ({
          url: "/consult/inquiry",
          method: "POST",
          body: payload,
        }),
      }
    ),
  }),
});

export const {
  useCreateAppointmentBookingMutation,
  useCreateInstructorBookingMutation,
  useSubmitInquiryMutation,
} = consultApi;
