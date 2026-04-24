import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

const roleApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getRoles: builder.query<PaginatedResponse<any>, string | void>({
      query: (params) => ({
        url: params ? `/roles?${params}` : `/roles`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }: { id: string }) => ({
                type: "Roles" as const,
                id,
              })),
              { type: "Roles", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Roles", id: "PARTIAL-LIST" }],
    }),
    getRoleById: builder.query<any, string>({
      query: (id) => `/roles/${id}`,
      providesTags: (response) => [
        { type: "Roles", id: response?.id },
        { type: "Roles", id: "PARTIAL-LIST" },
      ],
    }),
    createRole: builder.mutation<any, any>({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Roles", id: "PARTIAL-LIST" }],
    }),
    updateRole: builder.mutation<any, { id: string; body: any }>({
      query: ({ id, body }) => ({
        url: `/roles/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (response) => [
        { type: "Roles", id: response?.id },
        { type: "Roles", id: "PARTIAL-LIST" },
      ],
    }),
    deleteRole: builder.mutation<any, string>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Roles", id: "PARTIAL-LIST" }],
    }),
    getRoleMetadata: builder.query<any, void>({
      query: () => "/roles/metadata",
    }),
  }),
});

export const {
  useGetRolesQuery,
  useGetRoleByIdQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetRoleMetadataQuery,
} = roleApi;
