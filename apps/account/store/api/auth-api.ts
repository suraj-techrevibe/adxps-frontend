import { apiSlice } from "@/store/slices/api-slice";
import { EmptyResponse } from "@workspace/types/response";

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    logoutUser: builder.mutation<EmptyResponse, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const { useLogoutUserMutation } = authApi;
