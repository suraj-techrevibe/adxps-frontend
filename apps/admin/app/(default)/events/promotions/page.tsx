import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { EventPromotionsPage } from "@/components/event/event-promotions-page";

export const metadata: Metadata = { title: "Event Promotions - Admin Panel" };

export default function EventPromotionsRoute() {
  return (
    <ListLayout title="Event Promotions" subtitle="Monitor and control event promo codes.">
      <EventPromotionsPage />
    </ListLayout>
  );
}
