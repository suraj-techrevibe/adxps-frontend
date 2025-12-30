"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRightIcon, LogOutIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { sideNavLinks } from "@/constants/side-nav-links";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { getInitials } from "@workspace/utils/get-initials";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";

export function SideNav() {
  const pathname = usePathname();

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
    <aside
      className={cn(
        "md:px-4 md:py-4 md:border md:rounded-xl md:shadow-sm space-y-4  md:min-w-68 w-full md:w-auto h-min",
        pathname === "/" ? "block" : "hidden md:block"
      )}
    >
      {profile && (
        <div className="flex gap-2">
          <Avatar className="border shadow-xs size-9">
            <AvatarImage
              src={profile.avatar}
              alt="avatar"
              className="rounded-md"
            />
            <AvatarFallback className="text-sm font-medium rounded-lg">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted-foreground">{profile.email}</p>
          </div>
        </div>
      )}

      <ul>
        {sideNavLinks.map((item) => {
          return (
            <li key={item.title} className="w-full">
              <Link
                href={item.url}
                prefetch={false}
                className={cn(
                  "flex gap-2.5 items-center justify-between px-2 py-2 hover:text-primary",
                  pathname.startsWith(item.url)
                    ? "text-primary"
                    : "text-foreground"
                )}
              >
                <div className="flex gap-2.5 items-center">
                  <item.icon className="size-5" />
                  <span className="text-sm font-medium">{item.title}</span>
                </div>

                <ChevronRightIcon className="size-4 block md:hidden" />
              </Link>
            </li>
          );
        })}

        <li
          className="flex gap-2.5 items-center p-2 hover:text-primary cursor-pointer"
          onClick={handleLogout}
        >
          <LogOutIcon className="size-5" />
          <span className="text-sm font-medium">Logout</span>
        </li>
      </ul>
    </aside>
  );
}
