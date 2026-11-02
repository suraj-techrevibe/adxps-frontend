"use client";

import React from "react";
import Image from "next/image";

import { hasAdminPortalAccess } from "@workspace/types/user";
import { AdminLoginForm } from "@/components/auth/admin-login-form";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { apiSlice } from "@/store/slices/api-slice";
import { resetProfile } from "@/store/slices/profile-slice";

export default function AdminRootPage() {
  const dispatch = useAppDispatch();
  const { info: profile, isLoading } = useAppSelector((state) => state.profile);
  const [logoutUser] = useLogoutUserMutation();

  React.useEffect(() => {
    if (isLoading || !profile || hasAdminPortalAccess(profile)) return;

    void logoutUser()
      .unwrap()
      .catch(() => undefined)
      .finally(() => {
        dispatch(resetProfile());
        dispatch(apiSlice.util.resetApiState());
      });
  }, [dispatch, isLoading, logoutUser, profile]);

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="bg-muted relative hidden lg:block">
        <Image
          alt="ADXPS admin portal"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN5pznpotShQ4L7GsX68zp2AEKbHBniPlVfxu1"
          width={600}
          height={600}
          className="fixed inset-0 w-1/2 h-full object-cover object-bottom"
        />
      </div>
      <div className="bg-background flex min-h-dvh flex-col items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <Image
              unoptimized
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
              alt="ADXPS"
              width={44}
              height={44}
              className="w-11 h-auto"
            />
            <h1 className="text-2xl font-bold">Admin Portal</h1>
            <p className="text-sm text-muted-foreground">
              Sign in with an authorized ADXPS account.
            </p>
          </div>
          <AdminLoginForm existingProfile={profile} />
        </div>
      </div>
    </main>
  );
}
