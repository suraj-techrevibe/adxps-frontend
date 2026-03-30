import { UserRoleEnum } from "@workspace/types/user";

function getRoleLabel(role: UserRoleEnum): string {
  return role
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());
}

export const userRoles = Object.values(UserRoleEnum).map(role => ({
  label: getRoleLabel(role),
  value: role,
}));