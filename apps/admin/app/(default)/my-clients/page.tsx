import React from "react";
import { Metadata } from "next";
import { MyClients } from "@/components/agent/my-clients";

export const metadata: Metadata = {
  title: "My Clients - Admin Panel",
};

export default function MyClientsPage() {
  return (
    <main>
      <MyClients />
    </main>
  );
}
