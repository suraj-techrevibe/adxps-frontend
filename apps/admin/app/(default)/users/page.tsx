import React from "react";
import { Metadata } from "next";

import { UserTable } from "@/components/user/user-table";
import { ListLayout } from "@/components/layout/list-layout";
import Link from "next/link";
import { Button } from "@workspace/ui/components/button";
import { UserPlusIcon } from "lucide-react";
import { PermissionGate } from "@/components/shared/permission-gate";

export const metadata: Metadata = {
  title: "Users - Admin Panel",
};

export default function UserListPage() {
  return (
    <ListLayout
      title="Users"
      subtitle="Manage platform users and invite administrators with RBAC access."
      actionBar={
        <PermissionGate permission="MANAGE_USERS">
          <Button asChild>
            <Link href="/users/invite">
              <UserPlusIcon className="mr-2 size-4" />Invite user
            </Link>
          </Button>
        </PermissionGate>
      }
    >
      <UserTable />
    </ListLayout>
  );
}
