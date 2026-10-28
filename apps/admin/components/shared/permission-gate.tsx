"use client";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { hasModuleAccess, hasPermission } from "@/lib/access";

type PermissionGateProps = {
  permission?: string;
  module?: string;
  roles?: UserRoleEnum[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
};

export function PermissionGate({
  permission,
  module,
  roles,
  fallback = null,
  children,
}: PermissionGateProps) {
  const profile = useAppSelector((state) => state.profile.info);
  const roleAllowed = !roles?.length || Boolean(profile && roles.includes(profile.role));
  const allowed =
    roleAllowed &&
    (!permission || hasPermission(profile, permission)) &&
    (!module || hasModuleAccess(profile, module));

  return allowed ? <>{children}</> : <>{fallback}</>;
}
