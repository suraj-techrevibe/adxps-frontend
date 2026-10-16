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

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";

import { Button } from "@workspace/ui/components/button";

import { isBefore } from "date-fns";

import {
  AlertCircleIcon,
  CalendarIcon,
  MapPinIcon,
  Clock,
  UserCheck,
  RefreshCw,
} from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";

import { Alert, AlertTitle } from "@workspace/ui/components/alert";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";

import { RichTextRenderer } from "@/rich-text-editor/rich-text-renderer";

import { EventTicketActionCard } from "@/components/event-detail/event-ticket-action-card";

import { EventCustomPriceCard } from "@/components/event-detail/event-custom-price-card";

import { EventCard } from "@/components/shared/event-card";

import { formatInTimeZone } from "date-fns-tz";

import { EventInfo } from "@workspace/types/event";

import { getInitials } from "@workspace/utils/get-initials";

type Props = { eventInfo: EventInfo };

function toGCalDate(iso: string): string {
  return iso
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "")
    .replace(/Z$/, "Z");
}

export function EventDetailViewNew({ eventInfo }: Props) {
  const lastOccurrence =
    eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1];

  const isSaleClosed = lastOccurrence
    ? isBefore(new Date(lastOccurrence.end), new Date())
    : false;

  const [isMobileBookingOpen, setIsMobileBookingOpen] = React.useState(false);

  const relatedEvents = eventInfo.relatedEvents ?? [];

  const normalizedTags = eventInfo.tags
    .flatMap((tag) => tag.split(","))
    .map((tag) => tag.trim())
    .filter(Boolean);

  const handleAddToCalendar = () => {
    const start = eventInfo.schedule.occurrences[0]?.start;

    const end =
      eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1]
        ?.end;

    if (!start || !end) return;

    const params = new URLSearchParams({
      action: "TEMPLATE",

      text: eventInfo.title,

      details: eventInfo.description ?? "",

      location: eventInfo.venue?.city ?? "",

      dates: `${toGCalDate(start)}/${toGCalDate(end)}`,

      ctz: eventInfo.schedule.timezone,
    });

    window.open(
      `https://calendar.google.com/calendar/render?${params.toString()}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="w-full max-w-[80rem] mx-auto pb-8 sm:pb-12 px-4 sm:px-6 overflow-hidden">
      {isSaleClosed && (
        <Alert
          variant="destructive"
          className="flex justify-center border-destructive mb-4"
        >
          <AlertCircleIcon />

          <AlertTitle>Sales for this event are now closed.</AlertTitle>
        </Alert>
      )}

      {/* ─── HERO ─── */}

      <div className="overflow-hidden rounded-b-2xl bg-zinc-200 dark:bg-zinc-800 mb-6">
        <div className="aspect-[2/1] sm:aspect-[21/9] md:aspect-[24/9] relative">
          <Image
            unoptimized
            src={eventInfo.cover}
            alt={eventInfo.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* ─── TITLE + META ─── */}

      <div className="mb-8 space-y-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {eventInfo.hightlightText && (
            <Badge className="bg-purple-500 dark:bg-purple-600 shrink-0 border-0">
              {eventInfo.hightlightText}
            </Badge>
          )}

          {eventInfo.categories.map((c) => (
            <Badge key={c} variant="secondary" className="shrink-0">
              {c}
            </Badge>
          ))}
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
          {eventInfo.title}
        </h1>

        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-muted-foreground pt-1">
          <div className="flex items-center gap-1.5">
            <CalendarIcon className="size-4 shrink-0" />

            <span>
              {formatInTimeZone(
                eventInfo.schedule.occurrences[0]?.start ?? "",
                eventInfo.schedule.timezone,
                "EEE, MMM d",
              )}

              {eventInfo.schedule.occurrences.length > 1
                ? ` – ${formatInTimeZone(eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1]?.end ?? "", eventInfo.schedule.timezone, "MMM d, yyyy")}`
                : `, ${formatInTimeZone(eventInfo.schedule.occurrences[0]?.start ?? "", eventInfo.schedule.timezone, "yyyy")}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="size-4 shrink-0" />

            <span>
              {formatInTimeZone(
                eventInfo.schedule.occurrences[0]?.start ?? "",
                eventInfo.schedule.timezone,
                "h:mm a",
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <MapPinIcon className="size-4 shrink-0" />

            <span className="truncate max-w-[200px]">
              {eventInfo.venue.name}
            </span>
          </div>

          <button
            onClick={handleAddToCalendar}
            className="text-primary font-medium hover:underline ml-auto text-xs sm:text-sm"
          >
            + Add to Calendar
          </button>
        </div>
      </div>

      {/* ─── MAIN GRID: content left / sidebar right ─── */}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
        {/* ─── LEFT: Content ─── */}

        <div className="lg:col-span-3 space-y-10">
          {/* Description */}

          {eventInfo.description && (
            <div>
              <h2 className="text-lg sm:text-xl font-bold mb-4">
                About This Event
              </h2>

              <div className="prose prose-sm sm:prose-base max-w-none dark:prose-invert text-muted-foreground leading-relaxed">
                <RichTextRenderer content={eventInfo.description} />
              </div>
            </div>
          )}

          {/* Schedule + Location side by side */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Schedule */}

            <div className="rounded-xl border bg-card p-5 space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                <CalendarIcon className="size-4 text-primary" />
                Date & Time
              </h4>

              <div className="space-y-4">
                {eventInfo.schedule.occurrences.map((oc, i) => (
                  <div key={i}>
                    {eventInfo.schedule.occurrences.length > 1 && (
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                        Day {i + 1}
                      </p>
                    )}

                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">
                        {formatInTimeZone(
                          oc.start,
                          eventInfo.schedule.timezone,
                          "EEEE, d MMMM yyyy",
                        )}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {formatInTimeZone(
                          oc.start,
                          eventInfo.schedule.timezone,
                          "h:mm a",
                        )}

                        {" – "}

                        {formatInTimeZone(
                          oc.end,
                          eventInfo.schedule.timezone,
                          "h:mm a",
                        )}
                      </p>

                      {oc.entry && (
                        <p className="text-xs text-muted-foreground/70 flex items-center gap-1 mt-1">
                          <Clock className="size-3" />
                          Doors:{" "}
                          {formatInTimeZone(
                            oc.entry,
                            eventInfo.schedule.timezone,
                            "h:mm a",
                          )}
                        </p>
                      )}
                    </div>

                    {i < eventInfo.schedule.occurrences.length - 1 && (
                      <hr className="mt-4" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}

            {eventInfo.venue.name && (
              <div className="rounded-xl border bg-card p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold flex items-center gap-2">
                    <MapPinIcon className="size-4 text-primary" />
                    Location
                  </h4>

                  <Dialog>
                    <DialogTrigger asChild>
                      <button className="text-xs text-primary font-medium hover:underline">
                        View on Map
                      </button>
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>{eventInfo.venue.name}</DialogTitle>
                      </DialogHeader>

                      <iframe
                        src={(() => {
                          const q =
                            eventInfo.venue.coordinates?.lat &&
                            eventInfo.venue.coordinates?.lng
                              ? `${eventInfo.venue.coordinates.lat},${eventInfo.venue.coordinates.lng}`
                              : encodeURIComponent(
                                  [
                                    eventInfo.venue.name,
                                    eventInfo.venue.streetAddress,
                                    eventInfo.venue.city,
                                    eventInfo.venue.state,
                                  ]
                                    .filter(Boolean)
                                    .join(", "),
                                );

                          return `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
                        })()}
                        width="100%"
                        height="450"
                        style={{ border: 0, borderRadius: "0.5rem" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-0.5">
                  <p className="text-sm font-medium">{eventInfo.venue.name}</p>

                  <p className="text-sm text-muted-foreground">
                    {[
                      eventInfo.venue.streetAddress,
                      eventInfo.venue.city,
                      eventInfo.venue.state,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Policy + Meta compact */}

          <div className="rounded-xl border bg-card divide-y">
            <div className="p-4 flex items-center justify-between">
              <span className="text-sm flex items-center gap-2">
                <UserCheck className="size-3.5 text-muted-foreground" />
                Age Limit
              </span>

              <span className="text-sm text-muted-foreground">
                {eventInfo.minimumAge
                  ? `${eventInfo.minimumAge}+ only`
                  : "All ages welcome"}
              </span>
            </div>

            <div className="p-4 flex items-center justify-between">
              <span className="text-sm flex items-center gap-2">
                <RefreshCw className="size-3.5 text-muted-foreground" />
                Ticket Transfer
              </span>

              <span className="text-sm text-muted-foreground">
                {eventInfo.isTransferable ? "Allowed" : "Not Allowed"}
              </span>
            </div>

            {eventInfo.policy && (
              <div className="p-4">
                <span className="text-sm font-medium block mb-1">Policy</span>

                <div className="text-sm text-muted-foreground prose prose-sm max-w-none dark:prose-invert">
                  <RichTextRenderer content={eventInfo.policy} />
                </div>
              </div>
            )}
          </div>

          {/* Organizer + Partners on mobile */}

          <div className="lg:hidden rounded-xl border bg-card divide-y">
            <div className="p-5 space-y-3">
              <h4 className="font-bold text-sm">Organized by</h4>

              <div className="flex items-center gap-3">
                <Avatar className="size-11 border-2 border-primary/15 shadow-xs shrink-0">
                  <AvatarImage
                    src={eventInfo.organizer.avatar || ""}
                    alt={eventInfo.organizer.name}
                  />

                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(eventInfo.organizer.name)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {eventInfo.organizer.name}
                  </p>

                  <p className="text-xs text-muted-foreground truncate">
                    {eventInfo.organizer.email}
                  </p>
                </div>
              </div>
            </div>

            {eventInfo.partnersAndCommunities.length > 0 && (
              <div className="p-5 space-y-3">
                <h4 className="font-bold text-sm">
                  Our Community &amp; Partners
                </h4>

                <div className="space-y-2.5">
                  {eventInfo.partnersAndCommunities.map((guest, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Avatar className="size-8 border shadow-xs shrink-0">
                        <AvatarImage
                          src={guest.avatar || ""}
                          alt={guest.name}
                        />

                        <AvatarFallback className="text-[10px] font-bold">
                          {getInitials(guest.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">
                          {guest.name}
                        </p>

                        <p className="text-[11px] text-muted-foreground truncate">
                          {guest.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ─── RIGHT: Sidebar (sticky) ─── */}

        <div className="hidden lg:block lg:col-span-2">
          <div className="sticky top-24 space-y-6">
            {/* Tickets */}

            {!isSaleClosed &&
              !(
                eventInfo.allowCustomPrice &&
                eventInfo.customPriceAmounts?.includes(0)
              ) && <EventTicketActionCard eventInfo={eventInfo} />}

            {!isSaleClosed && <EventCustomPriceCard eventInfo={eventInfo} />}

            {/* Organizer + Guests */}

            <div className="rounded-xl border bg-card divide-y">
              <div className="p-5 space-y-3">
                <h4 className="font-bold text-sm">Organized by</h4>

                <div className="flex items-center gap-3">
                  <Avatar className="size-11 border-2 border-primary/15 shadow-xs shrink-0">
                    <AvatarImage
                      src={eventInfo.organizer.avatar || ""}
                      alt={eventInfo.organizer.name}
                    />

                    <AvatarFallback className="text-sm font-bold">
                      {getInitials(eventInfo.organizer.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {eventInfo.organizer.name}
                    </p>

                    <p className="text-xs text-muted-foreground truncate">
                      {eventInfo.organizer.email}
                    </p>
                  </div>
                </div>
              </div>

              {eventInfo.partnersAndCommunities.length > 0 && (
                <div className="p-5 space-y-3">
                  <h4 className="font-bold text-sm">
                    Our Community &amp; Partners
                  </h4>

                  <div className="space-y-2.5">
                    {eventInfo.partnersAndCommunities.map((guest, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <Avatar className="size-8 border shadow-xs shrink-0">
                          <AvatarImage
                            src={guest.avatar || ""}
                            alt={guest.name}
                          />

                          <AvatarFallback className="text-[10px] font-bold">
                            {getInitials(guest.name)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate">
                            {guest.name}
                          </p>

                          <p className="text-[11px] text-muted-foreground truncate">
                            {guest.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* ─── EVENT TAGS ─── */}
      {normalizedTags.length > 0 && (
        <div className="mb-12">
          <h2 className="text-lg sm:text-xl font-bold mb-4">Event Tags</h2>

          <div className="flex flex-wrap gap-2">
            {normalizedTags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-full px-3 py-1 text-xs sm:text-sm font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* ─── MOBILE BOTTOM BAR + DRAWER ─── */}

      {!isSaleClosed && (
        <>
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-accent border-t px-6 w-full h-20 z-50">
            <div className="flex items-center justify-between w-full h-full">
              <div>
                <p className="text-sm font-bold truncate max-w-[200px]">
                  {eventInfo.title}
                </p>

                <p className="text-xs text-muted-foreground">
                  Reserve your spot
                </p>
              </div>

              <Button onClick={() => setIsMobileBookingOpen(true)}>
                Reserve
              </Button>
            </div>
          </div>

          <Drawer
            open={isMobileBookingOpen}
            onOpenChange={setIsMobileBookingOpen}
          >
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{eventInfo.title}</DrawerTitle>

                <DrawerDescription className="sr-only">
                  Book your tickets
                </DrawerDescription>
              </DrawerHeader>

              <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-4 space-y-6">
                {!(
                  eventInfo.allowCustomPrice &&
                  eventInfo.customPriceAmounts?.includes(0)
                ) && (
                  <EventTicketActionCard eventInfo={eventInfo} hideMobileUI />
                )}

                <EventCustomPriceCard eventInfo={eventInfo} hideMobileUI />
              </div>

              <DrawerFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsMobileBookingOpen(false)}
                >
                  Close
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </>
      )}

      {/* ─── RELATED EVENTS ─── */}

      {relatedEvents.length > 0 && (
        <div className="space-y-4 pt-8 border-t">
          <h2 className="text-lg sm:text-xl font-bold">You might also like</h2>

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
    </section>
  );
}
