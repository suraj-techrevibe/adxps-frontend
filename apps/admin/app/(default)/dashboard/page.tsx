import React from "react";
import { Metadata } from "next";
import AnalyticsDashboard from "@/components/analytics/analytics-dashboard";

export const metadata: Metadata = {
  title: "Analytics Dashboard - Admin Panel",
};

export default function AdminDashboardPage() {
  return (
    <main>
      <AnalyticsDashboard />
    </main>
  );
}
