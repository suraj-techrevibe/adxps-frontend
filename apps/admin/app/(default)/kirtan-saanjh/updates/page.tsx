import { Metadata } from "next";
import { ListLayout } from "@/components/layout/list-layout";
import { KirtanSaanjhUpdateTable } from "@/components/kirtan-saanjh/kirtan-saanjh-update-table";

export const metadata: Metadata = {
  title: "Kirtan Saanjh Updates - Admin Panel",
};

export default function KirtanSaanjhUpdateListPage() {
  return (
    <ListLayout
      title="Updates"
      subtitle="Manage community updates displayed on the Kirtan Saanjh public page."
    >
      <KirtanSaanjhUpdateTable />
    </ListLayout>
  );
}
