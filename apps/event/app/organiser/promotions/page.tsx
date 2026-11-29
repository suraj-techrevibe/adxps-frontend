import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/organiser/shared/list-layout";
import { OrganizerPromotionsPage } from "@/components/organiser/promotions/promotions-page";

export const metadata: Metadata = { title: "Promotions - Organiser Portal" };

export default function OrganizerPromotionsRoute() {
  return (
    <ListLayout title="Promotions" subtitle="Manage promo codes for your events.">
      <OrganizerPromotionsPage />
    </ListLayout>
  );
}
