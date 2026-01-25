"use client";

import React from "react";
import Link from "next/link";

import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";

export function SheetButtons() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);

  const [logoutUser] = useLogoutUserMutation();

  async function handleLogout() {
    try {
      await logoutUser().unwrap();
      dispatch(setProfileInfo(null));
      toast.success("You've been logged out");
      window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`;
    } catch {
      toast.error("Failed to logout");
    }
  }

  return (
    <>
      {profile ? (
        <>
          {[UserRoleEnum.SUPER_ADMIN, UserRoleEnum.ADMIN].includes(
            profile.role,
          ) ? (
            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_ADMIN}/dashboard`}
            >
              <Button>Go to Admin panel</Button>
            </Link>
          ) : (
            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/profile`}
            >
              <Button>Go to Profile</Button>
            </Link>
          )}

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </>
      ) : (
        <>
          <Link
            prefetch={false}
            href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`}
          >
            <Button className="cursor-pointer">Login</Button>
          </Link>

          <Link
            prefetch={false}
            href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/signup`}
          >
            <Button variant="outline" className="cursor-pointer">
              Sign up
            </Button>
          </Link>
        </>
      )}
    </>
  );
}
