"use client";

import React from "react";
import { Loader2Icon } from "lucide-react";

import { UserRoleEnum, hasAdminPortalAccess } from "@workspace/types/user";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { apiSlice } from "@/store/slices/api-slice";
import { resetProfile } from "@/store/slices/profile-slice";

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
  const [logoutUser] = useLogoutUserMutation();

  const hasAllowedRole = Boolean(
    profile &&
      (allowedRoles.length === 0 ||
        allowedRoles.includes(profile.role) ||
        profile.authorizedPermissions?.includes("GET_DASHBOARD_ANALYTICS") ||
        (profile.role.endsWith("_AGENT") && profile.authorizedPermissions?.some(
          (permission) => permission.startsWith("VIEW_") && permission.endsWith("_USERS")
        )))
  );
  const isAuthorized = Boolean(
    profile && hasAdminPortalAccess(profile) && hasAllowedRole
  );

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

  return <>{children}</>;
}
