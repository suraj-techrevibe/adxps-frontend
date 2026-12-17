import { BookingWorkflowUpdatePayload } from "@workspace/types/shared";
import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { ContactSubmission } from "@workspace/types/inquiry";

const contactSubmissionApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getContactSubmissions: builder.query<
      PaginatedResponse<ContactSubmission>,
      string | void
    >({
      query: (payload) => ({
        url: payload
          ? `/contact-submissions?${payload}`
          : `/contact-submissions`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "ContactSubmissions" as const,
                id,
              })),
              { type: "ContactSubmissions", id: "PARTIAL-LIST" },
            ]
          : [{ type: "ContactSubmissions", id: "PARTIAL-LIST" }],
    }),

    getContactSubmissionById: builder.query<ContactSubmission, string>({
      query: (id) => `/contact-submissions/${id}`,
      providesTags: (response) => [
        { type: "ContactSubmissions", id: response?.id },
        { type: "ContactSubmissions", id: "PARTIAL-LIST" },
      ],
    }),

    updateContactSubmissionWorkflow: builder.mutation<
      ContactSubmission,
      BookingWorkflowUpdatePayload
    >({
      query: (payload) => ({
        url: `/contact-submissions/${payload.id}/workflow`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "ContactSubmissions", id: response?.id },
        { type: "ContactSubmissions", id: "PARTIAL-LIST" },
      ],
    }),

    deleteContactSubmission: builder.mutation<ContactSubmission, string>({
      query: (id) => ({
        url: `/contact-submissions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "ContactSubmissions", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetContactSubmissionsQuery,
  useLazyGetContactSubmissionsQuery,
  useGetContactSubmissionByIdQuery,
  useUpdateContactSubmissionWorkflowMutation,
  useDeleteContactSubmissionMutation,
} = contactSubmissionApi;
