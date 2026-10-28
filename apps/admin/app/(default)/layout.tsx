import React from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@workspace/ui/components/sidebar";
import { Header } from "@/components/shared/header";
import { Sidebar } from "@/components/shared/sidebar";
import { AccessControlLayout } from "@/components/layout/access-control-layout";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessControlLayout>
      <SidebarProvider>
        <Sidebar variant="inset" />
        <SidebarInset className="overflow-x-hidden">
          <Header />
          <div className="px-4 lg:px-6 py-4 lg:py-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </AccessControlLayout>
  );
}
