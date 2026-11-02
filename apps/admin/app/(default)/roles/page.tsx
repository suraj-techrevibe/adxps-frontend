import React from "react";
import { Metadata } from "next";
import { RoleTable } from "@/components/roles/role-table";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Roles - Admin Panel",
};

export default function RolesListPage() {
  return (
    <ListLayout
      title="Role Management"
      subtitle="Create and manage custom roles and permissions for your team."
    >
      <RoleTable />
    </ListLayout>
  );
}
