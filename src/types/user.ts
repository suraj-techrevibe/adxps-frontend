export enum UserRoleEnum {
  USER,
  ADMIN,
  SUPER_ADMIN,
}

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRoleEnum;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};
