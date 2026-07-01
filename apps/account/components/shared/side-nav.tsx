"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOutIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { toast } from "@workspace/ui/components/sonner";
import {
  Sheet,
  SheetContent,
} from "@workspace/ui/components/sheet";

import { cn } from "@workspace/ui/lib/utils";
import { sideNavLinks } from "@/constants/side-nav-links";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { getInitials } from "@workspace/utils/get-initials";
import { useLogoutUserMutation } from "@/store/api/auth-api";
import { setProfileInfo } from "@/store/slices/profile-slice";
import { Logout } from "@/components/modals/Logout";
import { useSidebar } from "./sidebar-context";

function SidebarContent({ onNavClick }: { onNavClick?: () => void }) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.info);
  const [logoutUser] = useLogoutUserMutation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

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

  function handleLogoutConfirm() {
    handleLogout();
    setShowLogoutModal(false);
  }

  function handleLogoutCancel() {
    setShowLogoutModal(false);
  }

  return (
    <>
      {profile && (
        <div className="flex items-center gap-3 px-2 mb-8">
          <Avatar className="size-10 rounded-full border-2 border-amber-400 shrink-0">
            <AvatarImage
              src={profile.avatar}
              alt="avatar"
              className="rounded-full object-cover"
            />
            <AvatarFallback className="rounded-full bg-amber-400 text-white text-sm font-semibold">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {profile.name}
            </p>
            <p className="text-[0.625rem] text-gray-500">
              {profile.email}
            </p>
          </div>
        </div>
      )}

      <ul className="flex flex-col gap-0.5 flex-1">
        {sideNavLinks.map((item) => {
          const active = pathname.startsWith(item.url);
          return (
            <li key={item.title}>
              <Link
                href={item.url}
                prefetch={false}
                onClick={onNavClick}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors",
                  active
                    ? "text-amber-500 font-semibold"
                    : "text-gray-400 hover:text-gray-600 hover:bg-amber-50"
                )}
              >
                <item.icon
                  className={cn(
                    "size-4 shrink-0",
                    active ? "text-amber-400" : "text-gray-400"
                  )}
                  strokeWidth={1.7}
                />
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        onClick={() => setShowLogoutModal(true)}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-gray-600 hover:bg-amber-50 transition-colors mt-2 w-full"
      >
        <LogOutIcon className="size-4 shrink-0" strokeWidth={1.7} />
        Logout
      </button>

      <Logout
        open={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onBack={handleLogoutCancel}
      />
    </>
  );
}

export function SideNav() {
  return (
    <aside className="flex flex-col py-6 px-3 min-w-52 h-full">
      <SidebarContent />
    </aside>
  );
}

export function MobileSidebar() {
  const { open, setOpen } = useSidebar();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="p-0 w-64">
        <div className="flex flex-col py-6 px-3 h-full">
          <SidebarContent onNavClick={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
