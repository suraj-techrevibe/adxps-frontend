"use client";

import {
  CalendarCogIcon,
  CoinsIcon,
  LayoutGridIcon,
  LogOutIcon,
  UserCircleIcon,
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
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function UserMenu() {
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
      window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`;
    } catch {
      toast.error("Failed to logout");
    }
  }

  if (!profile) {
    return (
      <div className="hidden lg:flex items-center gap-2">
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
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="hidden lg:flex border shadow-xs size-8 rounded-lg cursor-pointer">
          <AvatarImage
            src={profile.avatar}
            alt="avatar"
            className="rounded-lg"
          />
          <AvatarFallback className="text-sm font-medium rounded-lg">
            {getInitials(profile.name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" side="bottom" className="w-45">
        <DropdownMenuLabel>
          <div className="grid text-left text-sm leading-tight">
            <span className="truncate font-medium">{profile.name}</span>
            <span className="text-muted-foreground truncate text-xs">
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
                <LayoutGridIcon /> Admin Panel
              </DropdownMenuItem>
            </Link>
          ) : (
            <>
              {canEnterOrganiserPortal && (
                <Link href="/organiser/dashboard" prefetch={false}>
                  <DropdownMenuItem className="cursor-pointer">
                    <CalendarCogIcon /> Organiser Portal
                  </DropdownMenuItem>
                </Link>
              )}
              <Link
                href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/profile`}
                prefetch={false}
              >
                <DropdownMenuItem className="cursor-pointer">
                  <UserCircleIcon /> Profile
                </DropdownMenuItem>
              </Link>
              <Link
                href={`${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/ad-coins`}
                prefetch={false}
              >
                <DropdownMenuItem className="cursor-pointer">
                  <CoinsIcon /> AD Coins
                </DropdownMenuItem>
              </Link>
            </>
          )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
          <LogOutIcon />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
