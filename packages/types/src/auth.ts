import { User } from "./user.js";

type Tokens = {
  access: {
    token: string;
    expiredAt: string;
  };
  refresh: {
    token: string;
    expiredAt: string;
  };
};

type SignupUserPayload = {
  name: string;
  email: string;
  password: string;
};

type VerifyAccountPayload = {
  email: string;
  code: string;
};

type SendVerificationCodePayload = {
  email: string;
};

type LoginUserPayload = {
  email: string;
  password: string;
};

type LoginUserResponse = {
  tokens: Tokens;
  account: User;
};

type ForgotPasswordPayload = {
  email: string;
};

type ResetPasswordPayload = {
  email: string;
  code: string;
  password: string;
};

type LogoutUserPayload = {
  refreshToken: string;
};

export type {
  Tokens,
  SignupUserPayload,
  SendVerificationCodePayload,
  VerifyAccountPayload,
  LoginUserPayload,
  LoginUserResponse,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  LogoutUserPayload,
};
