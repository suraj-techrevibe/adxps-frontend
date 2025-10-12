import React from "react";
import { Metadata } from "next";

import { UserRoleEnum } from "@/types/user";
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
      {children}
    </AccessControlLayout>
  );
}
