import React from "react";
import { Metadata } from "next";

import { UserDetail } from "@/components/user/user-detail";
import { ViewLayout } from "@/components/layout/view-layout";

export const metadata: Metadata = {
  title: "User Detail - Admin Panel",
};

export default function UserDetailViewPage() {
  return (
    <ViewLayout
      title="User Detail"
      subtitle="Here's a detailed information about an user."
      fallbackRoute="/users"
    >
      <UserDetail />
    </ViewLayout>
  );
}
