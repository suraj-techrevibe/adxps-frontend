import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { InviteUserForm } from "@/components/user/invite-user-form";

export const metadata: Metadata = {
  title: "Invite User - Admin Panel",
};

export default function InviteUserPage() {
  return (
    <FormLayout
      title="Invite user"
      subtitle="Create an account and assign its role before sending the invitation."
      fallbackRoute="/users"
    >
      <InviteUserForm />
    </FormLayout>
  );
}
