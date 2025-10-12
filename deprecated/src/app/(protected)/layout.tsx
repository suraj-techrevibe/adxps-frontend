import React from "react";

import { AccessControlLayout } from "@/components/shared/access-control-layout";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AccessControlLayout>{children}</AccessControlLayout>;
}
