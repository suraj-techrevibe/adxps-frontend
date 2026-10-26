"use client";

import AnalyticsDashboard from "@/components/analytics/analytics-dashboard";
import { AgentDashboard } from "@/components/agents/AgentDashboard";
import { useAppSelector } from "@/hooks/use-app-selector";

export function DashboardRouter() {
  const profile = useAppSelector((state) => state.profile.info);

  if (profile?.role?.endsWith("_AGENT")) {
    return <AgentDashboard />;
  }

  return <AnalyticsDashboard />;
}
