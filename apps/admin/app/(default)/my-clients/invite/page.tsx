import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { InviteUserForm } from "@/components/user/invite-user-form";

export const metadata: Metadata = {
  title: "Invite Client - Admin Panel",
};

/**
 * Agents invite clients from here rather than `/users/invite`, which is gated
 * on GET_USERS — a right agents deliberately don't hold (they list users only
 * through VIEW_OWN_CLIENTS, scoped to their own clients).
 */
export default function InviteClientPage() {
  return (
    <FormLayout
      title="Invite client"
      subtitle="Send a client an account setup link. They'll be linked to you."
      fallbackRoute="/my-clients"
    >
      <InviteUserForm />
    </FormLayout>
  );
}
