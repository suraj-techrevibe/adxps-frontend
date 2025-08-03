import React from "react";

import { UserRoleEnum } from "@/types/user";
import { AdminHeader } from "@/components/shared/admin-header";
import { AdminSidebar } from "@/components/shared/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AccessControlLayout } from "@/components/shared/access-control-layout";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessControlLayout
      allowedRoles={[UserRoleEnum.SUPER_ADMIN, UserRoleEnum.ADMIN]}
    >
      <SidebarProvider>
        <AdminSidebar variant="inset" />
        <SidebarInset className="overflow-x-hidden">
          <AdminHeader />
          <div className="px-4 lg:px-6 py-4 lg:py-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </AccessControlLayout>
  );
}
