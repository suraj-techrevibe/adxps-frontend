import React from "react";
import { Metadata } from "next";

import { UserTable } from "@/components/user/user-table";
import { AdminListLayout } from "@/components/shared/admin-list-layout";

export const metadata: Metadata = {
  title: "Users - Admin Panel",
};

export default function UserListPage() {
  return (
    <AdminListLayout title="Users" subtitle="Here's a list of all the users.">
      <UserTable />
    </AdminListLayout>
  );
}
