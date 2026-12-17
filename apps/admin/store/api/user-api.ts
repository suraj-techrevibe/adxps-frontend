import { apiSlice } from "@workspace/store/api-slice";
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

    inviteUser: builder.mutation<{ message: string; user: User }, {
      name: string;
      email: string;
      phone: string;
      role: string;
      isAgent?: boolean;
    }>({
      query: (body) => ({
        url: "/users/invite",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Users", id: "PARTIAL-LIST" }],
    }),

    resendUserInvitation: builder.mutation<{ message: string; user: User }, string>({
      query: (id) => ({
        url: `/users/${id}/invitation/resend`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Users", id },
        { type: "Users", id: "PARTIAL-LIST" },
      ],
    }),

    revokeUserInvitation: builder.mutation<{ message: string; user: User }, string>({
      query: (id) => ({
        url: `/users/${id}/invitation/revoke`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Users", id },
        { type: "Users", id: "PARTIAL-LIST" },
      ],
    }),

    searchUsers: builder.query<User[], string>({
      query: (searchTerm) => ({
        url: `/users?search=${encodeURIComponent(searchTerm)}`,
      }),
      transformResponse: (response: { results?: User[] } | User[]) => {
        return Array.isArray(response) ? response : response.results ?? [];
      },
      providesTags: (response) =>
        response
          ? [
              ...response.map((user) => ({
                type: "Users" as const,
                id: user.id,
              })),
              { type: "Users", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Users", id: "PARTIAL-LIST" }],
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
  useInviteUserMutation,
  useResendUserInvitationMutation,
  useRevokeUserInvitationMutation,
  useLazyGetUsersQuery,
  useSearchUsersQuery,
  useLazySearchUsersQuery,
  useGetUserByIdQuery,
  useLazyGetUserByIdQuery,
  useUpdateUserRoleByIdMutation,
  useDeleteUserMutation,
} = userApi;
