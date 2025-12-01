enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleEnum;
  avatar: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

type UserUpdatePayload = {
  id: string;
  body: {
    name?: string;
    email?: string;
    phone?: string;
    role?: string;
    isEmailVerified?: boolean;
    isPhoneVerified?: boolean;
  };
};

export { UserRoleEnum, type User, type UserUpdatePayload };
