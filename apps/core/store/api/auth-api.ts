import { apiSlice } from "@/store/slices/api-slice";
import { LogoutUserPayload } from "@workspace/types/auth";
import { EmptyResponse } from "@workspace/types/response";

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    logoutUser: builder.mutation<EmptyResponse, LogoutUserPayload>({
      query: (body) => ({
        url: "/auth/logout",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useLogoutUserMutation } = authApi;
