import React from "react";

import { MainHeader } from "@/components/shared/main-header";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MainHeader />
      {children}
    </>
  );
}
