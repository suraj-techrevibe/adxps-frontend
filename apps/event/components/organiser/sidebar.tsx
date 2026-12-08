"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  CalendarCogIcon,
  UsersRoundIcon,
  TicketsIcon,
  BadgePercentIcon,
} from "lucide-react";
import { UserRoleEnum } from "@workspace/types/user";
import { EventRoleKey } from "@workspace/types/event";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

import {
  Sidebar as SidebarRoot,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@workspace/ui/components/sidebar";

const navLinks = [
  {
    title: "Organiser",
    items: [
      { title: "Overview", url: "/organiser/dashboard", icon: LayoutDashboardIcon },
      { title: "My Events", url: "/organiser/my-events", icon: CalendarCogIcon },
      { title: "Teams", url: "/organiser/teams", icon: UsersRoundIcon },
      { title: "My Bookings", url: "/organiser/my-bookings", icon: TicketsIcon },
      { title: "Promotions", url: "/organiser/promotions", icon: BadgePercentIcon },
    ],
  },
];
// Note: (organiser) is a layout group only; actual URL segments start at organiser/

export function OrganiserSidebar() {
  const pathname = usePathname();
  const profile = useAppSelector((state) => state.profile.info);
  const { data } = useGetMyEventsQuery("limit=100&page=1");
  const hasGlobalAccess = [UserRoleEnum.ORGANISER, UserRoleEnum.EVENT_ADMIN, UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN].includes(profile?.role as UserRoleEnum);
  const canViewBookings = hasGlobalAccess || (data?.results ?? []).some((event) =>
    event.managementUsers?.some((member) => {
      const rawUserId = member.userId as unknown;
      const memberUserId =
        typeof rawUserId === "object" && rawUserId !== null && "id" in rawUserId
          ? (rawUserId as { id?: string }).id
          : member.userId;
      return memberUserId === profile?.id && [
      EventRoleKey.OWNER,
      EventRoleKey.MANAGER,
      EventRoleKey.BOOKING_MANAGER,
      EventRoleKey.VIEWER,
    ].includes(member.role);
    }),
  );
  const visibleNavLinks = navLinks.map((group) => ({
    ...group,
    items: group.items.filter((item) => item.title !== "My Bookings" || canViewBookings),
  }));

  return (
    <SidebarRoot collapsible="offcanvas" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <Link href="/">
                <Image
                  unoptimized
                  src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
                  alt="logo"
                  width={36}
                  height={36}
                  className="w-5 h-auto"
                />
                <span className="text-base font-semibold">ADXPS</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {visibleNavLinks.map((group) => (
          <SidebarGroup key={group.title} className="py-0">
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url || pathname.startsWith(item.url + "/")}
                      className="data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
                    >
                      <Link href={item.url} prefetch={false}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </SidebarRoot>
  );
}
