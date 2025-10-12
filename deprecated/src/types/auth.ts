import { User } from "@/types/user";

export type SignupUserPayload = {
  name: string;
  email: string;
  password: string;
};

export type VerifyAccountPayload = {
  email: string;
  code: string;
};

export type SendVerificationCodePayload = {
  email: string;
};

export type LoginUserPayload = {
  email: string;
  password: string;
};

export type Tokens = {
  access: {
    token: string;
    expiredAt: string;
  };
  refresh: {
    token: string;
    expiredAt: string;
  };
};

export type LoginUserResponse = {
  tokens: Tokens;
  account: User;
};

export type ForgotPasswordPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  email: string;
  code: string;
  password: string;
};

export type LogoutUserPayload = {
  refreshToken: string;
};
