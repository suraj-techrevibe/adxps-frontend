import React from "react";

import { AdminHeader } from "@/components/shared/admin-header";
import { AdminSidebar } from "@/components/shared/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AccessControlLayout } from "@/components/shared/access-control-layout";
import { UserRoleEnum } from "@/types/user";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessControlLayout
      allowedRoles={[UserRoleEnum.SUPER_ADMIN, UserRoleEnum.ADMIN]}
    >
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AdminSidebar variant="inset" />
        <SidebarInset>
          <AdminHeader />
          <div className="px-4 lg:px-6 py-4 lg:py-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </AccessControlLayout>
  );
}
