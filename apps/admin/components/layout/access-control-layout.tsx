"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, HomeIcon, Loader2Icon, ShieldAlertIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { hasAdminPortalAccess } from "@workspace/types/user";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { apiSlice } from "@/store/slices/api-slice";
import { resetProfile } from "@/store/slices/profile-slice";
import { canAccessAdminPath, firstAccessibleAdminPath } from "@/lib/access";
import { usePathname } from "next/navigation";

type AccessControlLayoutProps = {
  requiredPermissions?: string[];
  children: React.ReactNode;
};

export function AccessControlLayout({
  requiredPermissions = [],
  children,
}: AccessControlLayoutProps) {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);
  const isLoading = useAppSelector((state) => state.profile.isLoading);
  const pathname = usePathname();
  const router = useRouter();
  const [logoutUser] = useLogoutUserMutation();

  const hasRequiredPermissions = Boolean(
    profile && requiredPermissions.every((permission) => profile.authorizedPermissions?.includes(permission)),
  );
  const isAuthorized = Boolean(
    profile && hasAdminPortalAccess(profile) && hasRequiredPermissions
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
    // First page this profile can actually open, so "Go to dashboard" never
    // lands them on another 403 (agents, for example, have no /users access).
    const safeHome = firstAccessibleAdminPath(profile);

    return (
      <section className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-muted">
          <ShieldAlertIcon className="size-7 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <p className="text-5xl font-bold">403</p>
          <h1 className="text-lg font-semibold">
            You don&apos;t have access to this page
          </h1>
          <p className="max-w-md text-sm text-muted-foreground">
            Ask a workspace administrator to grant the required module or
            permission.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="cursor-pointer"
          >
            <ArrowLeftIcon className="mr-2 size-4" /> Go back
          </Button>
          <Button asChild>
            <Link href={safeHome}>
              <HomeIcon className="mr-2 size-4" /> Go to my dashboard
            </Link>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          You&apos;re signed in as {profile?.email}
        </p>
      </section>
    );
  }

  return <>{children}</>;
}
