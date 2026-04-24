import { User } from "@workspace/types/user";
import { apiSlice } from "@/store/slices/api-slice";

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
    getManagedUsers: builder.query<any, { page?: number; limit?: number; search?: string }>({
      query: (params) => {
        const urlParams = new URLSearchParams();
        if (params.page) urlParams.set("page", params.page.toString());
        if (params.limit) urlParams.set("limit", params.limit.toString());
        if (params.search) urlParams.set("search", params.search);

        return {
          url: "/users/me/managed-users",
          params: Object.fromEntries(urlParams),
        };
      },
      providesTags: ["Profile"],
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
  useGetManagedUsersQuery,
} = userApi;
