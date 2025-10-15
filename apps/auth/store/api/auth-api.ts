import {
  ForgotPasswordPayload,
  LoginUserPayload,
  LoginUserResponse,
  LogoutUserPayload,
  ResetPasswordPayload,
  SendVerificationCodePayload,
  SignupUserPayload,
  VerifyAccountPayload,
} from "@workspace/types/auth";
import { apiSlice } from "@/store/slices/api-slice";
import { EmptyResponse } from "@workspace/types/response";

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

    loginUser: builder.mutation<LoginUserResponse, LoginUserPayload>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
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

    logoutUser: builder.mutation<EmptyResponse, LogoutUserPayload>({
      query: (body) => ({
        url: "/auth/logout",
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
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useLogoutUserMutation,
} = authApi;
