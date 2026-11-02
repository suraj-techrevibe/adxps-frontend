"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck2Icon,
  LogInIcon,
  LogOutIcon,
  ShieldCheckIcon,
  UserPlusIcon,
  UserRoundIcon,
} from "lucide-react";

import { toast } from "@workspace/ui/components/sonner";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function SheetButtons() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);
  const hasGlobalEventAccess = [UserRoleEnum.ORGANISER, UserRoleEnum.EVENT_ADMIN, UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN].includes(profile?.role as UserRoleEnum);
  const { data: managedEvents } = useGetMyEventsQuery("limit=1&page=1", { skip: !profile || hasGlobalEventAccess });
  const canEnterOrganiserPortal = hasGlobalEventAccess || Boolean(managedEvents?.totalResults);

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
        {canEnterOrganiserPortal && (
          <Link href="/organiser/dashboard" prefetch={false} className="block w-full">
            <div className="flex min-h-[60px] w-full items-center gap-4 rounded-[14px] border border-[#E6E6EC] bg-white px-4 text-[#202758] transition-colors hover:bg-[#FFF9ED]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center"><CalendarCheck2Icon className="h-[23px] w-[23px]" strokeWidth={1.8} /></span>
              <span className="flex-1 text-left text-[16px] font-medium">Organiser Portal</span>
            </div>
          </Link>
        )}
        <Link
          prefetch={false}
          href={
            isAdmin
              ? `${process.env.NEXT_PUBLIC_DOMAIN_ADMIN}/dashboard`
              : `${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/profile`
          }
          className="block w-full"
        >
          <div
            className="
              flex
              min-h-[60px]
              w-full
              items-center
              gap-4
              rounded-[14px]
              bg-[#FFA500]
              px-4
              text-white
              shadow-[0_8px_20px_rgba(255,165,0,0.16)]
              transition-colors
              hover:bg-[#F39A00]
            "
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center">
              {isAdmin ? (
                <ShieldCheckIcon
                  className="h-[23px] w-[23px]"
                  strokeWidth={1.8}
                />
              ) : (
                <UserRoundIcon
                  className="h-[23px] w-[23px]"
                  strokeWidth={1.8}
                />
              )}
            </span>

            <span className="flex-1 text-left text-[16px] font-medium">
              {isAdmin ? "Go to Admin panel" : "Go to Profile"}
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="
            flex
            min-h-[60px]
            w-full
            cursor-pointer
            items-center
            gap-4
            rounded-[14px]
            border
            border-[#E6E6EC]
            bg-white
            px-4
            text-[#202758]
            shadow-[0_4px_12px_rgba(31,39,87,0.04)]
            transition-colors
            hover:bg-[#FAFAFC]
          "
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#656983]">
            <LogOutIcon
              className="h-[23px] w-[23px]"
              strokeWidth={1.8}
            />
          </span>

          <span className="flex-1 text-left text-[16px] font-medium">
            Logout
          </span>
        </button>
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
        <div
          className="
            flex
            min-h-[60px]
            w-full
            items-center
            gap-4
            rounded-[14px]
            bg-[#FFA500]
            px-4
            text-white
            shadow-[0_8px_20px_rgba(255,165,0,0.16)]
            transition-colors
            hover:bg-[#F39A00]
          "
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center">
            <LogInIcon
              className="h-[23px] w-[23px]"
              strokeWidth={1.8}
            />
          </span>

          <span className="flex-1 text-left text-[16px] font-medium">
            Login
          </span>
        </div>
      </Link>

      <Link
        prefetch={false}
        href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/signup`}
        className="block w-full"
      >
        <div
          className="
            flex
            min-h-[60px]
            w-full
            items-center
            gap-4
            rounded-[14px]
            border
            border-[#E6E6EC]
            bg-white
            px-4
            text-[#202758]
            shadow-[0_4px_12px_rgba(31,39,87,0.04)]
            transition-colors
            hover:bg-[#FAFAFC]
          "
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#656983]">
            <UserPlusIcon
              className="h-[23px] w-[23px]"
              strokeWidth={1.8}
            />
          </span>

          <span className="flex-1 text-left text-[16px] font-medium">
            Sign up
          </span>
        </div>
      </Link>
    </div>
  );
}
