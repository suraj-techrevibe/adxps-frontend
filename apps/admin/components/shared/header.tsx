"use client";

import React from "react";
import Link from "next/link";
import { HouseIcon, LayoutDashboardIcon, LogOutIcon } from "lucide-react";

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
import { Separator } from "@workspace/ui/components/separator";
import { SidebarTrigger } from "@workspace/ui/components/sidebar";

import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { getInitials } from "@workspace/utils/get-initials";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";
import { navLinks } from "@/constants/shared/nav-links";
import { canAccessAdminPath, firstAccessibleAdminPath } from "@/lib/access";
import { usePathname } from "next/navigation";

export function Header() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);
  const pathname = usePathname();
  const pageTitle = navLinks
    .flatMap((item) => item.sublinks)
    .find(({ url }) => pathname === url || pathname.startsWith(`${url}/`))?.title ?? "Dashboard";
  // Prefer the real dashboard; fall back to the first page this profile can
  // actually open, so the shortcut can never drop anyone on a 403.
  const dashboardPath = canAccessAdminPath(profile, "/dashboard")
    ? "/dashboard"
    : firstAccessibleAdminPath(profile);

  const [logoutUser] = useLogoutUserMutation();

  async function handleLogout() {
    try {
      await logoutUser().unwrap();
      dispatch(setProfileInfo(null));
      toast.success("You've been logged out");
      window.location.href = "/";
    } catch {
      toast.error("Failed to logout");
    }
  }

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) py-2">
      <div className="flex w-full items-center justify-between gap-2 px-4 lg:px-6">
        <div className="flex gap-1 lg-gap-2 items-center">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="text-base font-medium">{pageTitle}</h1>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="size-8 border shadow-xs rounded-lg cursor-pointer">
              <AvatarImage
                src={profile?.avatar ?? ""}
                alt={profile?.name ?? "avatar"}
              />
              <AvatarFallback className="text-xs font-medium rounded-lg">
                {getInitials(profile?.name ?? "")}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            side="bottom"
            sideOffset={4}
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
          >
            <DropdownMenuLabel>
              <div className="grid text-left text-sm leading-tight">
                <span className="truncate font-medium">{profile?.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {profile?.email}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <Link href={dashboardPath}>
                <DropdownMenuItem>
                  <LayoutDashboardIcon /> Dashboard
                </DropdownMenuItem>
              </Link>
              <Link href={process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000"}>
                <DropdownMenuItem>
                  <HouseIcon /> Main Page
                </DropdownMenuItem>
              </Link>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={handleLogout}>
              <LogOutIcon />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
