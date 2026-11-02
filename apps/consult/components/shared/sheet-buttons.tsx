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

      window.location.href =
        `${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`;
    } catch {
      toast.error("Failed to logout");
    }
  }

  if (profile) {
    const isAdmin = [
      UserRoleEnum.SUPER_ADMIN,
      UserRoleEnum.ADMIN,
    ].includes(profile.role);

    return (
      <div className="flex w-full flex-col gap-3">
        <Link
          prefetch={false}
          href={
            isAdmin
              ? `${process.env.NEXT_PUBLIC_DOMAIN_ADMIN}/dashboard`
              : `${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/profile`
          }
          className="block w-full"
        >
          <Button className="h-[48px] w-full cursor-pointer rounded-[10px] text-[14px] font-medium sm:h-[52px] sm:text-[15px]">
            {isAdmin
              ? "Go to Admin panel"
              : "Go to Profile"}
          </Button>
        </Link>

        <Button
          type="button"
          variant="outline"
          onClick={handleLogout}
          className="h-[48px] w-full cursor-pointer rounded-[10px] text-[14px] font-medium sm:h-[52px] sm:text-[15px]"
        >
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <Link
        prefetch={false}
        href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`}
        className="block w-full"
      >
        <Button className="h-[48px] w-full cursor-pointer rounded-[10px] text-[14px] font-medium sm:h-[52px] sm:text-[15px]">
          Login
        </Button>
      </Link>

      <Link
        prefetch={false}
        href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/signup`}
        className="block w-full"
      >
        <Button
          variant="outline"
          className="h-[48px] w-full cursor-pointer rounded-[10px] text-[14px] font-medium sm:h-[52px] sm:text-[15px]"
        >
          Sign up
        </Button>
      </Link>
    </div>
  );
}