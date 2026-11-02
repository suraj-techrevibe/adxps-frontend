import React from "react";
import { Metadata } from "next";
import { RoleForm } from "@/components/roles/role-form";
import { FormLayout } from "@/components/layout/form-layout";

export const metadata: Metadata = {
  title: "Create Role - Admin Panel",
};

export default function CreateRolePage() {
  return (
    <FormLayout
      title="Create New Role"
      subtitle="Define a new role with specific permissions and module access."
      fallbackRoute="/roles"
    >
      <RoleForm />
    </FormLayout>
  );
}
