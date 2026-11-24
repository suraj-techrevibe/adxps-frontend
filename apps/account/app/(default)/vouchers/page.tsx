import React from "react";
import { Metadata } from "next";

import { VoucherList } from "@/components/voucher/voucher-list";

export const metadata: Metadata = {
  title: "Vouchers - AD Express Services Account",
};

export default function VoucherHistoryPage() {
  return (
    <section className="space-y-4 w-full min-h-screen">
      <h2 className="text-lg font-bold">Vouchers</h2>
      <VoucherList />
    </section>
  );
}
