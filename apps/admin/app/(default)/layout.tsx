import React from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@workspace/ui/components/sidebar";
import { Header } from "@/components/shared/header";
import { Sidebar } from "@/components/shared/sidebar";
import { AccessControlLayout } from "@/components/layout/access-control-layout";
import { UserRoleEnum } from "@workspace/types/user";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessControlLayout allowedRoles={[
      UserRoleEnum.ADMIN,
      UserRoleEnum.SUPER_ADMIN,
      UserRoleEnum.EVENT_ADMIN,
      UserRoleEnum.TRAVEL_ADMIN,
      UserRoleEnum.CONSULT_ADMIN,
      UserRoleEnum.TAXATION_ADMIN,
      UserRoleEnum.EVENT_AGENT,
      UserRoleEnum.TRAVEL_AGENT,
      UserRoleEnum.CONSULT_AGENT,
      UserRoleEnum.TAXATION_AGENT,
    ]}>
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
