import React from "react";
import { Metadata } from "next";

import { UserRoleEnum } from "@/types/user";
import { AdminHeader } from "@/components/shared/admin-header";
import { AdminSidebar } from "@/components/shared/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AccessControlLayout } from "@/components/shared/access-control-layout";

export const metadata: Metadata = {
  title: "Admin Panel - AD Express Services",
  description:
    "Access the AD Express Services Admin Panel to manage bookings, payments, events, and customer details with ease.",
};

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
