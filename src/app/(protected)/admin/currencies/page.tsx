import React from "react";
import { Metadata } from "next";

import { AdminListLayout } from "@/components/shared/admin-list-layout";
import { RemitCurrencyTable } from "@/components/remit/remit-currency-table";

export const metadata: Metadata = {
  title: "Currency - Admin Panel",
};

export default function RemitCurrencyListPage() {
  return (
    <AdminListLayout
      title="Currency"
      subtitle="Here's a list of all the currencies."
      createPagePathname="/admin/currencies/create"
    >
      <RemitCurrencyTable />
    </AdminListLayout>
  );
}
