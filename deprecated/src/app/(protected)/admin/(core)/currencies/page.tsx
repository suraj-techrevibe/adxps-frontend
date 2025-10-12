import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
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
      actionBar={
        <Link prefetch={false} href="/admin/currencies/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create
          </Button>
        </Link>
      }
    >
      <RemitCurrencyTable />
    </AdminListLayout>
  );
}
