import React from "react";
import { Metadata } from "next";
import { MyClientDetail } from "@/components/agent/my-clients";

export const metadata: Metadata = {
  title: "Client Detail - Admin Panel",
};

export default async function MyClientDetailPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = await params;
  return (
    <main>
      <MyClientDetail clientId={clientId} />
    </main>
  );
}
