import {
  Testimonial,
  TestimonialChangeStatusPayload,
  TestimonialCreatePayload,
  TestimonialUpdatePayload,
} from "@workspace/types/testimonial";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const testimonialApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getTestimonials: builder.query<
      PaginatedResponse<Testimonial>,
      string | void
    >({
      query: (payload) => ({
        url: payload ? `/testimonials?${payload}` : `/testimonials`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Testimonials" as const,
                id,
              })),
              { type: "Testimonials", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Testimonials", id: "PARTIAL-LIST" }],
    }),

    getTestimonialById: builder.query<Testimonial, string>({
      query: (id) => `/testimonials/${id}`,
      providesTags: (response) => [
        { type: "Testimonials", id: response?.id },
        { type: "Testimonials", id: "PARTIAL-LIST" },
      ],
    }),

    createTestimonial: builder.mutation<Testimonial, TestimonialCreatePayload>({
      query: (payload) => ({
        url: "/testimonials",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Testimonials", id: "PARTIAL-LIST" }],
    }),

    updateTestimonial: builder.mutation<Testimonial, TestimonialUpdatePayload>({
      query: (payload) => ({
        url: `/testimonials/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Testimonials", id: response?.id },
        { type: "Testimonials", id: "PARTIAL-LIST" },
      ],
    }),

    changeTestimonialStatus: builder.mutation<
      Testimonial,
      TestimonialChangeStatusPayload
    >({
      query: (payload) => ({
        url: `/testimonials/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Testimonials", id: response?.id },
        { type: "Testimonials", id: "PARTIAL-LIST" },
      ],
    }),

    deleteTestimonial: builder.mutation<void, string>({
      query: (id) => ({
        url: `/testimonials/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Testimonials", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetTestimonialsQuery,
  useLazyGetTestimonialsQuery,
  useGetTestimonialByIdQuery,
  useLazyGetTestimonialByIdQuery,
  useCreateTestimonialMutation,
  useUpdateTestimonialMutation,
  useChangeTestimonialStatusMutation,
  useDeleteTestimonialMutation,
} = testimonialApi;
