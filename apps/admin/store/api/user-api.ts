import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { User, UserUpdatePayload } from "@workspace/types/user";

const userApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => ({
        url: "/users/me",
      }),
      providesTags: ["Profile"],
    }),

    getUsers: builder.query<PaginatedResponse<User>, string | void>({
      query: (payload) => ({
        url: payload ? `/users?${payload}` : `/users`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...(response?.results || []).map(({ id }) => ({
                type: "Users" as const,
                id,
              })),
              { type: "Users", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Users", id: "PARTIAL-LIST" }],
    }),

    searchUsers: builder.query<User[], string>({
      query: (searchTerm) => ({
        url: `/users?search=${encodeURIComponent(searchTerm)}`,
      }),
      transformResponse: (response: User[]) => {
        console.log("searchUsers response:", response);
        return response;
      },
      providesTags: (response) =>
        response
          ? [
              ...((response as any)?.results || []).map((user: any) => ({
                type: "Users" as const,
                id: user.id,
              })),
              { type: "Users", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Users", id: "PARTIAL-LIST" }],
    }),

    getManagedUsersByAgent: builder.query<PaginatedResponse<User>, { agentId: string; page?: number; limit?: number }>({
      query: ({ agentId, page = 1, limit = 10 }) => ({
        url: `/agents/${agentId}/users?page=${page}&limit=${limit}`,
      }),
      providesTags: (response) =>
        response
          ? [
              ...(response?.results || []).map(({ id }) => ({
                type: "Users" as const,
                id,
              })),
              { type: "Users", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Users", id: "PARTIAL-LIST" }],
    }),

    getMyManagedUsers: builder.query<PaginatedResponse<User>, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/users/me/managed-users?page=${page}&limit=${limit}`,
      }),
      providesTags: ["Users"],
    }),

    getUserById: builder.query<User, string>({
      query: (id) => `/users/${id}`,
      providesTags: (response) => [
        { type: "Users", id: response?.id },
        { type: "Users", id: "PARTIAL-LIST" },
      ],
    }),

    updateUserRoleById: builder.mutation<User, UserUpdatePayload>({
      query: (payload) => ({
        url: `/users/${payload.id}/role`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Users", id: response?.id },
        { type: "Users", id: "PARTIAL-LIST" },
        "Agent",
        "Hierarchy",
      ],
    }),

    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Users", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useGetUsersQuery,
  useLazyGetUsersQuery,
  useSearchUsersQuery,
  useLazySearchUsersQuery,
  useGetUserByIdQuery,
  useLazyGetUserByIdQuery,
  useUpdateUserRoleByIdMutation,
  useDeleteUserMutation,
  useGetManagedUsersByAgentQuery,
  useLazyGetManagedUsersByAgentQuery,
  useGetMyManagedUsersQuery,
} = userApi;
