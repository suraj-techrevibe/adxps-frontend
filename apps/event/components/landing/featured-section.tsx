"use client";

import React from "react";
import Link from "next/link";
import { CalendarXIcon, CloudAlertIcon } from "lucide-react";

import { EventCard } from "@/components/shared/event-card";

import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { useGetPublicEventsQuery } from "@/store/api/eventApi";

export function FeaturedSection() {
  const {
    data: events,
    isLoading,
    isSuccess,
  } = useGetPublicEventsQuery("limit=6&page=1&isFeatured=true");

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
          <Link prefetch={false} href="/search">
            <Button variant="default">Explore more</Button>
          </Link>
        </RevealWrapper>
      </div>

      {isLoading ? (
        <RevealWrapper className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => {
              return (
                <Skeleton
                  key={index}
                  className="w-full h-[350px] bg-zinc-200 rounded-xl"
                />
              );
            })}
          </div>
        </RevealWrapper>
      ) : !isSuccess ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <CloudAlertIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">
              Unable to display featured events
            </h3>
            <p className="text-sm text-muted-foreground max-w-md">
              There are currently no featured events available. Please check
              back later for exciting events!
            </p>
          </div>
        </RevealWrapper>
      ) : events.results.length === 0 ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <CalendarXIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">No events found</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Looks like there are no events featured right now. Check back soon
              for exciting events!
            </p>
          </div>
        </RevealWrapper>
      ) : (
        <RevealWrapper className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {events?.results.map((event) => {
            return (
              <RevealWrapper key={event.id}>
                <EventCard eventInfo={event}></EventCard>
              </RevealWrapper>
            );
          })}
        </RevealWrapper>
      )}
    </section>
  );
}
