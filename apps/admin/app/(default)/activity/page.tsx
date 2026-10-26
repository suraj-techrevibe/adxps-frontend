import { Metadata } from "next";

import { ActivityView } from "@/components/activity/activity-view";

export const metadata: Metadata = { title: "Recent Activities - Admin Panel" };

export default function ActivityPage() {
  return <ActivityView />;
}
