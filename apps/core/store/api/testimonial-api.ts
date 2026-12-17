import { apiSlice } from "@workspace/store/api-slice";
import { Testimonial } from "@workspace/types/testimonial";
import { PaginatedResponse } from "@workspace/types/response";

const travelApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicTestimonials: builder.query<
      PaginatedResponse<Testimonial>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/testimonials/public?${payload}`
          : `/testimonials/public`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "PublicTestimonials" as const,
                id,
              })),
              { type: "PublicTestimonials", id: "PARTIAL-LIST" },
            ]
          : [{ type: "PublicTestimonials", id: "PARTIAL-LIST" }],
    }),

    getPublicTestimonialById: builder.query<Testimonial, string>({
      query: (id) => `/testimonials/public/${id}`,
      providesTags: (response) => [
        { type: "PublicTestimonials", id: response?.id },
        { type: "PublicTestimonials", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetPublicTestimonialsQuery,
  useLazyGetPublicTestimonialsQuery,
  useGetPublicTestimonialByIdQuery,
  useLazyGetPublicTestimonialByIdQuery,
} = travelApi;
