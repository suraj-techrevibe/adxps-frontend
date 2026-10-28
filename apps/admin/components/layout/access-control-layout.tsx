"use client";

import React from "react";
import { Loader2Icon } from "lucide-react";

import { UserRoleEnum, hasAdminPortalAccess } from "@workspace/types/user";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { apiSlice } from "@/store/slices/api-slice";
import { resetProfile } from "@/store/slices/profile-slice";
import { canAccessAdminPath } from "@/lib/access";
import { usePathname } from "next/navigation";

type AccessControlLayoutProps = {
  allowedRoles?: UserRoleEnum[];
  children: React.ReactNode;
};

export function AccessControlLayout({
  allowedRoles = [],
  children,
}: AccessControlLayoutProps) {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);
  const isLoading = useAppSelector((state) => state.profile.isLoading);
  const pathname = usePathname();
  const [logoutUser] = useLogoutUserMutation();

  const hasAllowedRole = Boolean(
    profile &&
      (allowedRoles.length === 0 ||
        allowedRoles.includes(profile.role) ||
        profile.authorizedPermissions?.includes("GET_DASHBOARD_ANALYTICS"))
  );
  const isAuthorized = Boolean(
    profile && hasAdminPortalAccess(profile) && hasAllowedRole
  );
  const isPathAuthorized = isAuthorized && canAccessAdminPath(profile, pathname);

  React.useEffect(() => {
    if (isLoading || isAuthorized) return;

    let cancelled = false;
    const clearSessionAndRedirect = async () => {
      try {
        await logoutUser().unwrap();
      } catch {
        // An expired session is already invalid server-side.
      } finally {
        if (!cancelled) {
          dispatch(resetProfile());
          dispatch(apiSlice.util.resetApiState());
          window.location.replace("/");
        }
      }
    };

    void clearSessionAndRedirect();
    return () => {
      cancelled = true;
    };
  }, [dispatch, isAuthorized, isLoading, logoutUser]);

  if (isLoading || !isAuthorized) {
    return (
      <section className="w-full min-h-dvh flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </section>
    );
  }

  if (!isPathAuthorized) {
    return (
      <section className="flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-6xl font-bold">403</p>
        <h1 className="text-lg font-semibold">You don&apos;t have access to this page</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Ask a workspace administrator to grant the required module or permission.
        </p>
      </section>
    );
  }

  return <>{children}</>;
}
