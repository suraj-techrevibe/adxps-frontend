"use client";

import {
  HouseIcon,
  LayoutGridIcon,
  LogOutIcon,
  UserCircleIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserRoleEnum } from "@/types/user";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/helpers/get-initials";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useLogoutUserMutation } from "@/store/api/authApi";
import { setProfileInfo } from "@/store/slices/profileSlice";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ProtectedUserMenu() {
  const router = useRouter();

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

  if (!profile) {
    return (
      <Link prefetch={false} href="/login">
        <Button className="cursor-pointer">Login</Button>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="border shadow-xs size-9 rounded-lg cursor-pointer">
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
            profile.role
          ) ? (
            <Link href="/admin/dashboard" prefetch={false}>
              <DropdownMenuItem className="cursor-pointer">
                <LayoutGridIcon /> Admin Panel
              </DropdownMenuItem>
            </Link>
          ) : (
            <Link href="/profile" prefetch={false}>
              <DropdownMenuItem className="cursor-pointer">
                <UserCircleIcon /> Profile
              </DropdownMenuItem>
            </Link>
          )}
          <Link href="/" prefetch={false}>
            <DropdownMenuItem className="cursor-pointer">
              <HouseIcon /> Main Page
            </DropdownMenuItem>
          </Link>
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
