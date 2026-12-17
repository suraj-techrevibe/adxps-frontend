import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";

export interface AdminRole {
  id: string;
  name: string;
  description?: string;
  permissions: string[];
  modules: string[];
  isStatic?: boolean;
  createdAt?: string;
}

export interface AdminRolePayload {
  name: string;
  description?: string;
  permissions: string[];
  modules: string[];
}

const roleApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getRoles: builder.query<PaginatedResponse<AdminRole>, string | void>({
      query: (params) => ({
        url: params ? `/roles?${params}` : `/roles`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Roles" as const,
                id,
              })),
              { type: "Roles", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Roles", id: "PARTIAL-LIST" }],
    }),
    getRoleById: builder.query<AdminRole, string>({
      query: (id) => `/roles/${id}`,
      providesTags: (response) => [
        { type: "Roles", id: response?.id },
        { type: "Roles", id: "PARTIAL-LIST" },
      ],
    }),
    createRole: builder.mutation<AdminRole, AdminRolePayload>({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Roles", id: "PARTIAL-LIST" }],
    }),
    updateRole: builder.mutation<AdminRole, { id: string; body: AdminRolePayload }>({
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
    deleteRole: builder.mutation<void, string>({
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
