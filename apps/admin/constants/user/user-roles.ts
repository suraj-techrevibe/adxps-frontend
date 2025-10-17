import { UserRoleEnum } from "@workspace/types/user";

export const userRoles = [
  {
    label: "User",
    value: UserRoleEnum.USER,
  },
  {
    label: "Admin",
    value: UserRoleEnum.ADMIN,
  },
  {
    label: "Super Amin",
    value: UserRoleEnum.SUPER_ADMIN,
  },
];
