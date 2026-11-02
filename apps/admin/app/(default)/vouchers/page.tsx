import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { VoucherTable } from "@/components/voucher/voucher-table";

export const metadata: Metadata = {
  title: "Vouchers - Admin Panel",
};

export default function VoucherListPage() {
  return (
    <ListLayout title="Voucher" subtitle="Here's a list of all the vouchers.">
      <VoucherTable />
    </ListLayout>
  );
}
