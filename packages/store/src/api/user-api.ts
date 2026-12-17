import type { User } from "@workspace/types/user";

import { apiSlice } from "../slices/api-slice.js";

const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => ({
        url: "/users/me",
      }),
      providesTags: ["Profile"],
    }),
  }),
});

export const { useGetProfileQuery, useLazyGetProfileQuery } = userApi;
