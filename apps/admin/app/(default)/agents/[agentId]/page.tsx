import { Metadata } from "next";

import { AgentDetail } from "@/components/agent/agent-detail";
import { ViewLayout } from "@/components/layout/view-layout";

export const metadata: Metadata = {
  title: "Agent Detail - Admin Panel",
};

export default function AgentDetailPage() {
  return (
    <ViewLayout
      title="Agent Detail"
      subtitle="Profile, activity timeline and login sessions for this agent."
      fallbackRoute="/agents"
    >
      <AgentDetail />
    </ViewLayout>
  );
}
