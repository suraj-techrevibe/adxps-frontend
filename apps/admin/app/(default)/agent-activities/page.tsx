import { Metadata } from "next";

import { AgentActivityStream } from "@/components/agent/agent-activity-stream";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Agent Activities - Admin Panel",
};

export default function AgentActivitiesPage() {
  return (
    <ListLayout
      title="Agent Activity Monitoring"
      subtitle="A business-level record of agent work. Security audit logs remain separate."
    >
      <AgentActivityStream />
    </ListLayout>
  );
}
