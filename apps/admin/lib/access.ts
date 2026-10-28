import { User, UserRoleEnum, hasAdminPortalAccess } from "@workspace/types/user";
import { navLinks } from "@/constants/shared/nav-links";

export type AdminProfile = Pick<User, "role" | "authorizedModules" | "authorizedPermissions">;

export function hasPermission(profile: AdminProfile | null | undefined, permission: string) {
  return Boolean(
    profile &&
      (profile.role === UserRoleEnum.ADMIN ||
        profile.role === UserRoleEnum.SUPER_ADMIN ||
        profile.authorizedPermissions?.includes(permission)),
  );
}

export function hasModuleAccess(profile: AdminProfile | null | undefined, module?: string) {
  if (!module) return true;
  return Boolean(
    profile &&
      (profile.role === UserRoleEnum.ADMIN ||
        profile.role === UserRoleEnum.SUPER_ADMIN ||
        profile.authorizedModules?.includes(module)),
  );
}

export function canAccessNavItem(
  profile: AdminProfile | null | undefined,
  item: { module?: string; sublinks: Array<{ url: string; roles: UserRoleEnum[] }> },
  pathname: string,
) {
  if (!profile || !hasAdminPortalAccess(profile)) return false;

  const sublink = item.sublinks.find(
    ({ url }) => pathname === url || pathname.startsWith(`${url}/`),
  );
  if (!sublink) return true;

  const roleAllowed = sublink.roles.includes(profile.role);
  return roleAllowed || hasModuleAccess(profile, item.module);
}

export function canAccessAdminPath(profile: AdminProfile | null | undefined, pathname: string) {
  if (!profile || !hasAdminPortalAccess(profile)) return false;
  if (pathname === "/dashboard" || pathname === "/activity") {
    return hasPermission(profile, "GET_DASHBOARD_ANALYTICS");
  }

  const item = navLinks.find(({ sublinks }) =>
    sublinks.some(({ url }) => pathname === url || pathname.startsWith(`${url}/`)),
  );
  return item ? canAccessNavItem(profile, item, pathname) : true;
}
