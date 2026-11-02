import { apiSlice } from "@/store/slices/api-slice";
import { EmptyResponse } from "@workspace/types/response";
import { LoginUserPayload } from "@workspace/types/auth";
import { User } from "@workspace/types/user";

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation<User, LoginUserPayload>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    logoutUser: builder.mutation<EmptyResponse, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginUserMutation, useLogoutUserMutation } = authApi;
