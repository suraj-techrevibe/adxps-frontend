import React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/event/event-card";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { featuredEvents } from "@/constants/event/featured-events";

export function EventFeaturedSection() {
  return (
    <section
      id="featured-events"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-4">
        <div className="space-y-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Featured Events
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Wondering what&apos;s happening right now? Discover the most
              popular and trending events happening near you.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper className="flex items-center justify-center gap-2">
          <Link prefetch={false} href="/events/search">
            <Button variant="default">Explore more</Button>
          </Link>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {featuredEvents.map((event) => {
          return (
            <RevealWrapper key={event.id}>
              <EventCard eventInfo={event}></EventCard>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
