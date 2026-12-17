import { User, AgentClientActivity } from "@workspace/types/user";
import { apiSlice } from "@workspace/store/api-slice";

const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => ({
        url: "/users/me",
      }),
      providesTags: ["Profile"],
    }),
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (data) => ({
        url: "/users/me",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),
    uploadAvatar: builder.mutation<User, FormData>({
      query: (formData) => ({
        url: "/users/me/avatar",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Profile"],
    }),
    deleteAvatar: builder.mutation<User, void>({
      query: () => ({
        url: "/users/me/avatar",
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),
    addAddress: builder.mutation<User, any>({
      query: (data) => ({
        url: "/users/me/addresses",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),
    updateAddress: builder.mutation<User, { addressId: string; data: any }>({
      query: ({ addressId, data }) => ({
        url: `/users/me/addresses/${addressId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),
    deleteAddress: builder.mutation<User, string>({
      query: (addressId) => ({
        url: `/users/me/addresses/${addressId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),
    setDefaultAddress: builder.mutation<User, string>({
      query: (addressId) => ({
        url: `/users/me/addresses/${addressId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Profile"],
    }),
    changePassword: builder.mutation<{ message: string }, { currentPassword: string; newPassword: string }>({
      query: (data) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
    }),
    getMyClients: builder.query<{ results: User[] }, void>({
      query: () => ({ url: "/users/me/clients" }),
      providesTags: ["Profile"],
    }),
    inviteMyClient: builder.mutation<{ message: string; user: User }, { name: string; email: string; phone: string }>({
      query: (body) => ({ url: "/users/me/clients/invite", method: "POST", body }),
      invalidatesTags: ["Profile"],
    }),
    getClientActivities: builder.query<
      {
        client: User;
        activities: AgentClientActivity[];
        total: number;
        totalResults: number;
        totalPages: number;
        page: number;
        limit: number;
      },
      { clientId: string; page: number; limit?: number }
    >({
      query: ({ clientId, page, limit = 25 }) => ({
        url: `/users/me/clients/${clientId}/activities?page=${page}&limit=${limit}`,
      }),
    }),
  }),
});

export const { 
  useGetProfileQuery, 
  useLazyGetProfileQuery,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useDeleteAvatarMutation,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
  useChangePasswordMutation,
  useGetMyClientsQuery,
  useInviteMyClientMutation,
  useGetClientActivitiesQuery,
} = userApi;
