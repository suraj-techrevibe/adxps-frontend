"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useLogoutUserMutation } from "@/store/api/authApi";
import { setProfileInfo } from "@/store/slices/profileSlice";

export function SheetButtons() {
  const router = useRouter();
  const pathname = usePathname();

  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);

  const [logoutUser] = useLogoutUserMutation();

  async function handleLogout() {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        throw new Error("Refresh token not found");
      }

      await logoutUser({
        refreshToken,
      }).unwrap();
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("accessToken");
      dispatch(setProfileInfo(null));
      toast.success("You've been logged out");
      router.push("/login");
    } catch {
      toast.error("Failed to logout");
    }
  }

  return (
    <>
      {profile ? (
        <>
          {[UserRoleEnum.SUPER_ADMIN, UserRoleEnum.ADMIN].includes(
            profile.role
          ) ? (
            <Link prefetch={false} href="/admin/dashboard">
              <Button>Go to Admin panel</Button>
            </Link>
          ) : (
            <Link prefetch={false} href="/profile">
              <Button>Go to Profile</Button>
            </Link>
          )}

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </>
      ) : (
        <Link prefetch={false} href="/login">
          <Button>Login</Button>
        </Link>
      )}
    </>
  );
}
