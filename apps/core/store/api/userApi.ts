import { User } from "@workspace/types/user";
import { apiSlice } from "@/store/slices/apiSlice";

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => ({
        url: "/users/me",
      }),
      providesTags: ["Profile"],
    }),
  }),
});

export const { useGetProfileQuery, useLazyGetProfileQuery } = authApi;
