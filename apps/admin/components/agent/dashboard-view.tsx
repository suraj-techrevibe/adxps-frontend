"use client";

import { Loader2Icon } from "lucide-react";

import { isAgentRole } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { AgentDashboard } from "@/components/agent/agent-dashboard";
import AnalyticsDashboard from "@/components/analytics/analytics-dashboard";

/**
 * `/dashboard` serves two audiences: administrators get the analytics
 * dashboard, agents get their broker dashboard. Which one renders is decided
 * by the authenticated profile, never by the URL.
 */
export function DashboardView() {
  const profile = useAppSelector((state) => state.profile.info);
  const isLoading = useAppSelector((state) => state.profile.isLoading);

  if (isLoading || !profile) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  return isAgentRole(profile.role) ? <AgentDashboard /> : <AnalyticsDashboard />;
}
