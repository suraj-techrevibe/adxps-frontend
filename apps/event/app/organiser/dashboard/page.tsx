import React from "react";
import { Metadata } from "next";
import { OverviewDashboard } from "@/components/organiser/dashboard/overview-dashboard";

export const metadata: Metadata = {
  title: "Overview - Organiser Portal",
};

export default function OrganiserDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Overview</h2>
        <p className="text-sm text-muted-foreground">
          Your events, bookings and revenue at a glance.
        </p>
      </div>
      <OverviewDashboard />
    </div>
  );
}
