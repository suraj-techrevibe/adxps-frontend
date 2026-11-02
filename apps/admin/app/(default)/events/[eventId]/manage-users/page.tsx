import React from "react";
import { Metadata } from "next";

import { EventManageUsersPage } from "@/components/events/EventManageUsersPage";
import { AccessControlLayout } from "@/components/layout/access-control-layout";

export const metadata: Metadata = {
  title: "Manage Event Users - Admin Panel",
};

interface Props {
  params: Promise<{
    eventId: string;
  }>;
}

export default async function EventManageUsersPageWrapper({ params }: Props) {
  const { eventId } = await params;

  return (
    <AccessControlLayout requiredPermissions={["VIEW_EVENT_USERS"]}>
      <EventManageUsersPage eventId={eventId} />
    </AccessControlLayout>
  );
}
