import { apiSlice } from "@/store/slices/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import { User, UserUpdatePayload } from "@workspace/types/user";

const authApi = apiSlice.injectEndpoints({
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
              ...response.results.map(({ id }) => ({
                type: "Users" as const,
                id,
              })),
              { type: "Users", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Users", id: "PARTIAL-LIST" }],
    }),

    updateUser: builder.mutation<User, UserUpdatePayload>({
      query: (payload) => ({
        url: `/users/${payload.id}`,
        method: "PATCH",
        body: payload.body,
      }),
      invalidatesTags: (response) => [
        { type: "Users", id: response?.id },
        { type: "Users", id: "PARTIAL-LIST" },
      ],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useGetUsersQuery,
  useLazyGetUsersQuery,
  useUpdateUserMutation,
} = authApi;
