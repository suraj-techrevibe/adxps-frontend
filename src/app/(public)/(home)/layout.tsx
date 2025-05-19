import React from "react";

import { HomeHeader } from "@/components/home/home-header";
import { HomeFooter } from "@/components/home/home-footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HomeHeader />
      {children}
      <HomeFooter />
    </>
  );
}
