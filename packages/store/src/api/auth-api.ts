import type {
  ForgotPasswordPayload,
  LoginUserPayload,
  ResetPasswordPayload,
  SendVerificationCodePayload,
  SignupUserPayload,
  VerifyAccountPayload,
} from "@workspace/types/auth";
import type { EmptyResponse } from "@workspace/types/response";
import type { User } from "@workspace/types/user";

import { apiSlice } from "../slices/api-slice.js";

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signupUser: builder.mutation<EmptyResponse, SignupUserPayload>({
      query: (body) => ({
        url: "/auth/signup",
        method: "POST",
        body,
      }),
    }),

    verifyAccount: builder.mutation<EmptyResponse, VerifyAccountPayload>({
      query: (body) => ({
        url: "/auth/verify-account",
        method: "POST",
        body,
      }),
    }),

    sendVerificationCode: builder.mutation<
      EmptyResponse,
      SendVerificationCodePayload
    >({
      query: (body) => ({
        url: "/auth/send-verification-code",
        method: "POST",
        body,
      }),
    }),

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

    forgotPassword: builder.mutation<EmptyResponse, ForgotPasswordPayload>({
      query: (body) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body,
      }),
    }),

    resetPassword: builder.mutation<EmptyResponse, ResetPasswordPayload>({
      query: (body) => ({
        url: "/auth/reset-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useSignupUserMutation,
  useVerifyAccountMutation,
  useSendVerificationCodeMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
