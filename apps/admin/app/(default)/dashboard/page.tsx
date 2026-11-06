import React from "react";
import { Metadata } from "next";
import { DashboardView } from "@/components/agent/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard - Admin Panel",
};

export default function AdminDashboardPage() {
  return (
    <main>
      <DashboardView />
    </main>
  );
}
