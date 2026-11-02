"use client";

import React from "react";
import { useGetRoleByIdQuery } from "@/store/api/role-api";
import { RoleForm } from "@/components/roles/role-form";
import { FormLayout } from "@/components/layout/form-layout";
import { useParams } from "next/navigation";

export default function EditRolePage() {
  const params = useParams();
  const roleId = params.roleId as string;
  const { data: role, isLoading } = useGetRoleByIdQuery(roleId);

  if (isLoading) {
    return <div>Loading role data...</div>;
  }

  if (!role) {
    return <div>Role not found.</div>;
  }

  return (
    <FormLayout
      title={`Edit Role: ${role.name}`}
      subtitle="Update role permissions and module access."
      fallbackRoute="/roles"
    >
      <RoleForm initialData={role} roleId={roleId} />
    </FormLayout>
  );
}
