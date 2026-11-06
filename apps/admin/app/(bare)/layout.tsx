import React from "react";

import { AccessControlLayout } from "@/components/layout/access-control-layout";

// Bare pages skip the sidebar, but not the permission check: the ticket
// scanner POSTs to a MANAGE_EVENT_BOOKINGS endpoint.
export default function BareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AccessControlLayout>{children}</AccessControlLayout>;
}
