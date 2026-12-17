import {
  Career,
  CareerChangeStatusPayload,
  CareerCreatePayload,
  CareerUpdatePayload,
} from "@workspace/types/career";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const careerApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getCareers: builder.query<PaginatedResponse<Career>, string | void>({
      query: (payload) => ({
        url: payload ? `/careers?${payload}` : `/careers`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Careers" as const,
                id,
              })),
              { type: "Careers", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Careers", id: "PARTIAL-LIST" }],
    }),

    getCareerById: builder.query<Career, string>({
      query: (id) => `/careers/${id}`,
      providesTags: (response) => [
        { type: "Careers", id: response?.id },
        { type: "Careers", id: "PARTIAL-LIST" },
      ],
    }),

    createCareer: builder.mutation<Career, CareerCreatePayload>({
      query: (payload) => ({
        url: "/careers",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Careers", id: "PARTIAL-LIST" }],
    }),

    updateCareer: builder.mutation<Career, CareerUpdatePayload>({
      query: (payload) => ({
        url: `/careers/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Careers", id: response?.id },
        { type: "Careers", id: "PARTIAL-LIST" },
      ],
    }),

    changeCareerStatus: builder.mutation<Career, CareerChangeStatusPayload>({
      query: (payload) => ({
        url: `/careers/${payload.id}/status`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Careers", id: response?.id },
        { type: "Careers", id: "PARTIAL-LIST" },
      ],
    }),

    deleteCareer: builder.mutation<void, string>({
      query: (id) => ({
        url: `/careers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Careers", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetCareersQuery,
  useLazyGetCareersQuery,
  useGetCareerByIdQuery,
  useLazyGetCareerByIdQuery,
  useCreateCareerMutation,
  useUpdateCareerMutation,
  useChangeCareerStatusMutation,
  useDeleteCareerMutation,
} = careerApi;
