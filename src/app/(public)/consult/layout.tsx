import React from "react";
import { Metadata } from "next";

import { ConsultHeader } from "@/components/consult/consult-header";
import { ConsultFooter } from "@/components/consult/consult-footer";

export const metadata: Metadata = {
  title: "AD Consult",
  description:
    "We offer comprehensive and professional consultation services to students and professionals who aspire to pursue higher education or career opportunities abroad, guiding them through every step of the international application and relocation process.",
};

export default function ConsultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ConsultHeader />
      {children}
      <ConsultFooter />
    </>
  );
}
