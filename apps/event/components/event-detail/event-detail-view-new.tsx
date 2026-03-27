"use client";

import { AlertCircleIcon } from "lucide-react";
import React from "react";
import Image from "next/image";
import { isBefore } from "date-fns";

import { Badge } from "@workspace/ui/components/badge";
import { Alert, AlertTitle } from "@workspace/ui/components/alert";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { RichTextRenderer } from "@/rich-text-editor/rich-text-renderer";
import { EventTicketActionCard } from "@/components/event-detail/event-ticket-action-card";
import { EventDetailSchedule } from "@/components/event-detail/event-detail-schedule";
import { EventDetailLocation } from "@/components/event-detail/event-detail-location";
import { EventDetailPeople } from "@/components/event-detail/event-detail-people";
import { EventCard } from "@/components/shared/event-card";

import { EventInfo } from "@workspace/types/event";

type EventDetailViewNewProps = {
  eventInfo: EventInfo;
};

export function EventDetailViewNew({ eventInfo }: EventDetailViewNewProps) {
  const isSaleClosed = isBefore(
    new Date(
      eventInfo.schedule.occurrences.length > 0
        ? (eventInfo.schedule.occurrences[
          eventInfo.schedule.occurrences.length - 1
        ]?.end ?? "")
        : ""
    ),
    new Date()
  );

  const relatedEvents = eventInfo.relatedEvents ?? [];

  const parsedDescription =
    typeof eventInfo.description === "string"
      ? JSON.parse(eventInfo.description)
      : eventInfo.description;

  return (
    <section className="w-full max-w-[80rem] mx-auto py-12 px-6">
      {isSaleClosed && (
        <Alert
          variant="destructive"
          className="flex justify-center border-destructive mb-4"
        >
          <AlertCircleIcon />
          <AlertTitle>Sales for this event are now closed.</AlertTitle>
        </Alert>
      )}

      <div className="space-y-6">
        <div className="bg-zinc-200 dark:bg-zinc-800 rounded-2xl max-h-[432px] flex justify-center overflow-hidden">
          <Image
            unoptimized
            src={eventInfo.cover}
            alt={eventInfo.title}
            width={1200}
            height={432}
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            {eventInfo.hightlightText && eventInfo.hightlightText.length > 0 && (
              <Badge className="bg-purple-500 dark:bg-purple-600">
                {eventInfo.hightlightText}
              </Badge>
            )}
            {eventInfo.categories.map((category) => (
              <Badge key={category}>{category}</Badge>
            ))}
          </div>
          <h1 className="text-3xl font-extrabold">{eventInfo.title}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <EventDetailSchedule schedule={eventInfo.schedule} />
            <EventDetailLocation venue={eventInfo.venue} />
            <EventDetailPeople
              guests={eventInfo.guests}
              organizer={eventInfo.organizer}
            />

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Event Description</h4>
              <RichTextRenderer content={parsedDescription} />
            </div>

            {eventInfo.tags.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xl font-bold">Tags</h4>
                <div className="flex gap-2 items-center flex-wrap">
                  {eventInfo.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-full text-xs px-4 py-2"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {!isSaleClosed && <EventTicketActionCard eventInfo={eventInfo} />}
        </div>

        {relatedEvents.length > 0 && (
          <div className="space-y-4 pt-6 border-t">
            <h4 className="text-xl font-bold">Other events you may like</h4>
            <div className="relative">
              <Carousel
                opts={{ align: "start", dragFree: true, loop: false }}
                className="w-full"
              >
                <CarouselContent className="-ml-3">
                  {relatedEvents.map((event) => (
                    <CarouselItem
                      key={event.id}
                      className="pl-3 basis-[85%] sm:basis-[48%] md:basis-[36%] lg:basis-[28%]"
                    >
                      <EventCard eventInfo={event} variant="related" />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex -left-5 shadow-md" />
                <CarouselNext className="hidden sm:flex -right-5 shadow-md" />
              </Carousel>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
