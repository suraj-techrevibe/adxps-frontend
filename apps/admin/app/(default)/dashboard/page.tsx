import React from "react";
import { Metadata } from "next";
import { DashboardRouter } from "@/components/dashboard/dashboard-router";

export const metadata: Metadata = {
  title: "Analytics Dashboard - Admin Panel",
};

export default function AdminDashboardPage() {
  return <main><DashboardRouter /></main>;
}
