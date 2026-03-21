import React from "react";
import { Metadata } from "next";

import { EventManageUsersPage } from "@/components/events/EventManageUsersPage";
import { AccessControlLayout } from "@/components/layout/access-control-layout";
import { UserRoleEnum } from "@workspace/types/user";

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
    <AccessControlLayout allowedRoles={[
      UserRoleEnum.SUPER_ADMIN,
      UserRoleEnum.EVENT_ADMIN,
      UserRoleEnum.TRAVEL_ADMIN,
      UserRoleEnum.CONSULT_ADMIN,
      UserRoleEnum.TAXATION_ADMIN
    ]}>
      <EventManageUsersPage eventId={eventId} />
    </AccessControlLayout>
  );
}