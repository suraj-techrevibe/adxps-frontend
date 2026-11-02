"use client";

import { useAppSelector } from "@/hooks/use-app-selector";
import { hasModuleAccess, hasPermission } from "@/lib/access";

type PermissionGateProps = {
  permission?: string;
  module?: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
};

export function PermissionGate({
  permission,
  module,
  fallback = null,
  children,
}: PermissionGateProps) {
  const profile = useAppSelector((state) => state.profile.info);
  const allowed =
    (!permission || hasPermission(profile, permission)) &&
    (!module || hasModuleAccess(profile, module));

  return allowed ? <>{children}</> : <>{fallback}</>;
}
