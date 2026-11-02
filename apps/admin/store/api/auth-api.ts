import { apiSlice } from "@/store/slices/api-slice";
import { LoginUserPayload } from "@workspace/types/auth";
import { User } from "@workspace/types/user";
import { EmptyResponse } from "@workspace/types/response";

const authApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    loginUser: builder.mutation<User, LoginUserPayload>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
    }),
    logoutUser: builder.mutation<EmptyResponse, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useLogoutUserMutation,
} = authApi;
