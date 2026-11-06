import { Metadata } from "next";

import { AgentDirectory } from "@/components/agent/agent-directory";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Agents - Admin Panel",
};

export default function AgentsPage() {
  return (
    <ListLayout
      title="Agent Management"
      subtitle="Monitor agent status, sessions and business activity across modules."
    >
      <AgentDirectory />
    </ListLayout>
  );
}
