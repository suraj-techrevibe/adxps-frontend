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

type LogoutUserPayload = {
  refreshToken: string;
};

export type { Tokens, LogoutUserPayload };
