import React from "react";

import { AdminHeader } from "@/components/shared/admin-header";
import { AdminSidebar } from "@/components/shared/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminSidebar variant="inset" />
      <SidebarInset className="overflow-x-hidden">
        <AdminHeader />
        <div className="px-4 lg:px-6 py-4 lg:py-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
