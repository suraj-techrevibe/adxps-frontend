"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Sidebar as SidebarRoot,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroupLabel,
} from "@workspace/ui/components/sidebar";

import { navLinks } from "@/constants/shared/nav-links";
import { useAppSelector } from "@/hooks/use-app-selector";

export function Sidebar({
  variant,
}: {
  variant: "sidebar" | "floating" | "inset";
}) {
  const pathname = usePathname();
  const profile = useAppSelector((state) => state.profile.info);

  return (
    <SidebarRoot collapsible="offcanvas" variant={variant}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href={process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000"}>
                <Image
                  unoptimized={true}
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
        {navLinks.map((item) => {
          const isSuperOrAdmin =
            profile?.role === "SUPER_ADMIN" || profile?.role === "ADMIN";
          const isAgent = profile?.role?.endsWith("_AGENT") === true;

          // Check if module is authorized
          const isModuleAuthorized =
            !item.module ||
            isSuperOrAdmin ||
            (!isAgent && profile?.authorizedModules &&
              Array.isArray(profile.authorizedModules) &&
              profile.authorizedModules.includes(item.module));

          // Check if user has access to any sublinks in this group
          const hasAccessToAnySublink = item.sublinks.some((subitem) => {
            // Role-based check (ADMIN, SUPER_ADMIN with explicit roles)
            if (profile?.role && subitem.roles.includes(profile.role))
              return true;

            // Module-based check: if this nav group's module is authorized
            if (
              !isAgent && item.module &&
              profile?.authorizedModules?.includes(item.module)
            )
              return true;

            return false;
          });

          if (!isModuleAuthorized || !hasAccessToAnySublink) {
            return null;
          }

          return (
            <SidebarGroup key={item.title} className="py-0">
              <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.sublinks.map((subitem) => {
                    const hasRoleAccess =
                      profile?.role && subitem.roles.includes(profile.role);
                    const hasModuleAccess =
                      !isAgent && item.module &&
                      profile?.authorizedModules?.includes(item.module);

                    if (hasRoleAccess || hasModuleAccess) {
                      return (
                        <SidebarMenuItem key={subitem.title}>
                          <SidebarMenuButton
                            asChild
                            isActive={
                              pathname === subitem.url ||
                              (pathname.startsWith(subitem.url + "/") &&
                                !item.sublinks.some(
                                  (s) =>
                                    s.url !== subitem.url &&
                                    pathname.startsWith(s.url)
                                ))
                            }
                            className="data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
                          >
                            <Link href={subitem.url} prefetch={false} target={subitem.target} rel={subitem.target === "_blank" ? "noopener noreferrer" : undefined}>
                              <subitem.icon />
                              <span>{subitem.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    }

                    return null;
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
    </SidebarRoot>
  );
}
