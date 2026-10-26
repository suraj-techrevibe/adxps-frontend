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
  phone: string;
  password: string;
  agentReferralId?: string;
  agentReferralToken?: string;
};

type VerifyAccountPayload = {
  email: string;
  code: string;
  referralCode?: string;
};

type SendVerificationCodePayload = {
  email: string;
};

type LoginUserPayload = {
  email: string;
  password: string;
};

type ForgotPasswordPayload = {
  email: string;
};

type ResetPasswordPayload = {
  email: string;
  code: string;
  password: string;
};

export type {
  Tokens,
  SignupUserPayload,
  SendVerificationCodePayload,
  VerifyAccountPayload,
  LoginUserPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
};
