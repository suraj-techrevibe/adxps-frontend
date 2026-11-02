import React from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@workspace/ui/components/sidebar";
import { OrganiserSidebar } from "@/components/organiser/sidebar";
import { OrganiserHeader } from "@/components/organiser/header";
import { OrganiserAccessGuard } from "@/components/organiser/organiser-access-guard";

export default function OrganiserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OrganiserAccessGuard>
      <SidebarProvider>
        <OrganiserSidebar />
        <SidebarInset className="overflow-x-hidden">
          <OrganiserHeader />
          <div className="px-4 lg:px-6 py-4 lg:py-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </OrganiserAccessGuard>
  );
}
