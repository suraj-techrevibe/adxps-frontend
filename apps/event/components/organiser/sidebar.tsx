"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  CalendarCogIcon,
  TicketsIcon,
} from "lucide-react";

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
      { title: "My Bookings", url: "/organiser/my-bookings", icon: TicketsIcon },
    ],
  },
];
// Note: (organiser) is a layout group only; actual URL segments start at organiser/

export function OrganiserSidebar() {
  const pathname = usePathname();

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
        {navLinks.map((group) => (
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
