import React from "react";
import { Metadata } from "next";

import { UserTable } from "@/components/user/user-table";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Users - Admin Panel",
};

export default function UserListPage() {
  return (
    <ListLayout title="Users" subtitle="Here's a list of all the users.">
      <UserTable />
    </ListLayout>
  );
}
