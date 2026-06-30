"use client";

import React from "react";
import Image from "next/image";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer";
import { Button } from "@workspace/ui/components/button";
import { isBefore } from "date-fns";
import { AlertCircleIcon } from "lucide-react";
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
import { EventCustomPriceCard } from "@/components/event-detail/event-custom-price-card";
import { EventDetailSchedule } from "@/components/event-detail/event-detail-schedule";
import { EventDetailLocation } from "@/components/event-detail/event-detail-location";
import { EventDetailPeople } from "@/components/event-detail/event-detail-people";
import { EventDetailInfo } from "@/components/event-detail/event-detail-info";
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

  const [isMobileBookingOpen, setIsMobileBookingOpen] = React.useState(false);

  const relatedEvents = eventInfo.relatedEvents ?? [];

  return (
    <section className="w-full max-w-[80rem] mx-auto py-12 px-4 sm:px-6 overflow-hidden">
      {isSaleClosed && (
        <Alert
          variant="destructive"
          className="flex justify-center border-destructive mb-4"
        >
          <AlertCircleIcon />
          <AlertTitle>Sales for this event are now closed.</AlertTitle>
        </Alert>
      )}

      <div className="space-y-6 w-full min-w-0">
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

        <div className="flex flex-col gap-2 w-full min-w-0 overflow-hidden">
          <div className="flex items-center gap-1.5 flex-wrap">
            {eventInfo.hightlightText && eventInfo.hightlightText.length > 0 && (
              <Badge className="bg-purple-500 dark:bg-purple-600 shrink-0">
                {eventInfo.hightlightText}
              </Badge>
            )}
            {eventInfo.categories.map((category) => (
              <Badge key={category} className="shrink-0">{category}</Badge>
            ))}
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-tight wrap-break-words w-full">
            {eventInfo.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">

            <div className="space-y-3">
              <RichTextRenderer content={eventInfo.description} />
            </div>

            <EventDetailSchedule schedule={eventInfo.schedule} eventInfo={eventInfo} />
            <EventDetailLocation venue={eventInfo.venue} />
            <EventDetailPeople
              guests={eventInfo.guests}
              organizer={eventInfo.organizer}
            />

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Policy</h4>
              <EventDetailInfo
                minimumAge={eventInfo.minimumAge}
                isTransferable={eventInfo.isTransferable}
              />
              {eventInfo.policy && (
                <RichTextRenderer content={eventInfo.policy} />
              )}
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

          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {!isSaleClosed && !(eventInfo.allowCustomPrice && eventInfo.customPriceAmounts?.includes(0)) && (
              <EventTicketActionCard eventInfo={eventInfo} />
            )}
            {!isSaleClosed && (
              <EventCustomPriceCard eventInfo={eventInfo} />
            )}
          </div>
        </div>

        {!isSaleClosed && (
          <>
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t px-6 w-full h-20 z-50">
              <div className="flex items-center justify-between w-full h-full">
                <div>
                  <h3 className="text-xl font-extrabold">{eventInfo.title}</h3>
                  <p className="text-xs text-muted-foreground">Reserve your spot</p>
                </div>
                <Button onClick={() => setIsMobileBookingOpen(true)}>
                  Reserve
                </Button>
              </div>
            </div>

            <Drawer open={isMobileBookingOpen} onOpenChange={setIsMobileBookingOpen}>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>{eventInfo.title}</DrawerTitle>
                  <DrawerDescription className="sr-only">
                    Book your tickets
                  </DrawerDescription>
                </DrawerHeader>
                <div className="px-4 pb-4 space-y-6">
                  {!(eventInfo.allowCustomPrice && eventInfo.customPriceAmounts?.includes(0)) && (
                    <EventTicketActionCard eventInfo={eventInfo} hideMobileUI />
                  )}
                  <EventCustomPriceCard eventInfo={eventInfo} hideMobileUI />
                </div>
                <DrawerFooter>
                  <Button variant="outline" onClick={() => setIsMobileBookingOpen(false)}>
                    Close
                  </Button>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </>
        )}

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
    </section >
  );
}
