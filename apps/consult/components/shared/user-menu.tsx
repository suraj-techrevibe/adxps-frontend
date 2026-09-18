"use client";

import {
  CoinsIcon,
  LayoutGridIcon,
  LogOutIcon,
  UserCircleIcon,
  UsersIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { getInitials } from "@workspace/utils/get-initials";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";

export function UserMenu() {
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

  if (!profile) {
    return (
      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 md:gap-2">
        <Link
          prefetch={false}
          href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`}
          className="shrink-0"
        >
          <Button className="h-8 cursor-pointer whitespace-nowrap px-2 text-[11px] min-[390px]:px-2.5 min-[390px]:text-[12px] sm:h-9 sm:px-3 sm:text-[13px] md:px-4 md:text-sm">
            Login
          </Button>
        </Link>

        <Link
          prefetch={false}
          href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/signup`}
          className="shrink-0"
        >
          <Button
            variant="outline"
            className="h-8 cursor-pointer whitespace-nowrap px-2 text-[11px] min-[390px]:px-2.5 min-[390px]:text-[12px] sm:h-9 sm:px-3 sm:text-[13px] md:px-4 md:text-sm"
          >
            Sign up
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="flex size-8 cursor-pointer rounded-lg border shadow-xs sm:size-9 md:size-8 xl:size-9">
          <AvatarImage
            src={profile.avatar}
            alt="avatar"
            className="rounded-lg"
          />

          <AvatarFallback className="rounded-lg text-xs font-medium sm:text-sm">
            {getInitials(profile.name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        side="bottom"
        className="w-[210px] sm:w-[225px]"
      >
        <DropdownMenuLabel>
          <div className="grid min-w-0 text-left text-sm leading-tight">
            <span className="truncate font-medium">
              {profile.name}
            </span>

            <span className="truncate text-xs text-muted-foreground">
              {profile.email}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          {[UserRoleEnum.SUPER_ADMIN, UserRoleEnum.ADMIN].includes(
            profile.role,
          ) ? (
            <Link
              href={`${process.env.NEXT_PUBLIC_DOMAIN_ADMIN!}/dashboard`}
              prefetch={false}
            >
              <DropdownMenuItem className="cursor-pointer">
                <LayoutGridIcon />
                Admin Panel
              </DropdownMenuItem>
            </Link>
          ) : (
            <>
              <Link
                href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/profile`}
                prefetch={false}
              >
                <DropdownMenuItem className="cursor-pointer">
                  <UserCircleIcon />
                  Profile
                </DropdownMenuItem>
              </Link>

              <Link
                href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/ad-coins`}
                prefetch={false}
              >
                <DropdownMenuItem className="cursor-pointer">
                  <CoinsIcon />
                  AD Coins
                </DropdownMenuItem>
              </Link>

              <Link
                href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/managed-users`}
                prefetch={false}
              >
                <DropdownMenuItem className="cursor-pointer">
                  <UsersIcon />
                  Managed Users
                </DropdownMenuItem>
              </Link>
            </>
          )}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="cursor-pointer"
          onClick={handleLogout}
        >
          <LogOutIcon />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}