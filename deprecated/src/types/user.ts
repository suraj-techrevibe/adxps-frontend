export enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRoleEnum;
  avatar: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type UserUpdatePayload = {
  id: string;
  body: {
    name?: string;
    email?: string;
    role?: string;
    isEmailVerified?: boolean;
  };
};
