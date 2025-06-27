import React from "react";

import { ConsultServiceSidenav } from "@/components/consult/consult-service-sidenav";
import { ConsultServiceUsefulLinks } from "@/components/consult/consult-service-useful-links";

export default function ConsultServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
      <aside className="hidden lg:flex flex-col gap-6">
        <ConsultServiceSidenav />
        <ConsultServiceUsefulLinks />
      </aside>
      <div className="md:col-span-2">{children}</div>
    </main>
  );
}
