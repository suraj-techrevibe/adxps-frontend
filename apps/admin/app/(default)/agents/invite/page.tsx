import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { InviteUserForm } from "@/components/user/invite-user-form";

export const metadata: Metadata = {
  title: "Add Agent - Admin Panel",
};

export default function AddAgentPage() {
  return (
    <FormLayout
      title="Add agent"
      subtitle="Invite an agent and assign the role they will use across ADXPS."
      fallbackRoute="/agents"
    >
      <InviteUserForm agentOnly />
    </FormLayout>
  );
}
