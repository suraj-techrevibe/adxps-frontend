import {
  AlertCircleIcon,
  CalendarCheckIcon,
  ChevronRightIcon,
  DoorOpenIcon,
  MapPinIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { isBefore } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

import { EventInfo } from "@/types/event";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/string-utils";
import { getTzAbbreviation } from "@/lib/date-utils";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RichTextRenderer } from "@/components/rich-text-editor/rich-text-renderer";
import { EventTicketPurchaseCard } from "@/components/event/event-ticket-purchase-card";
import { EventTicketRegistrationCard } from "@/components/event/event-ticket-registration-card";

type EventDetailViewProps = { eventInfo: EventInfo };

export function EventDetailView({ eventInfo }: EventDetailViewProps) {
  const isSaleClosed = isBefore(new Date(eventInfo.schedule.end), new Date());

  return (
    <section className="w-full max-w-[80rem] mx-auto py-12 px-6 relative">
      {isSaleClosed && (
        <Alert
          variant="destructive"
          className="flex justify-center border-destructive"
        >
          <AlertCircleIcon />
          <AlertTitle>Sales for this event are now closed.</AlertTitle>
        </Alert>
      )}

      <div className="space-y-6 mt-3">
        <div className="relative bg-zinc-200 dark:bg-zinc-800 backdrop-blur-md rounded-2xl max-h-[432px] flex justify-center">
          <Image
            unoptimized={true}
            src={eventInfo.cover}
            alt="cover"
            width={640}
            height={640}
            className="w-full md:max-w-3xl h-auto object-cover rounded-2xl md:rounded-none border"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                {eventInfo.categories.map((category) => {
                  return <Badge key={category}>{category}</Badge>;
                })}
              </div>
              <h1 className="text-4xl font-extrabold">{eventInfo.title}</h1>
              <RichTextRenderer content={eventInfo.description} />
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Date & Time</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-2">
                <div className="flex gap-2.5 items-start">
                  <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                    <CalendarCheckIcon className="size-5 text-background" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Event starts on</p>
                    <p className="text-sm text-muted-foreground">
                      {formatInTimeZone(
                        eventInfo.schedule.start,
                        eventInfo.schedule.timezone,
                        "EEE, dd MMM yyyy, hh:mm aa"
                      )}
                      {formatInTimeZone(
                        eventInfo.schedule.end,
                        eventInfo.schedule.timezone,
                        " - hh:mm aa"
                      )}
                      &nbsp;({getTzAbbreviation(eventInfo.schedule.timezone)})
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                    <DoorOpenIcon className="size-5 text-background" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Door opens at</p>
                    <p className="text-sm text-muted-foreground">
                      {formatInTimeZone(
                        eventInfo.schedule.entry,
                        eventInfo.schedule.timezone,
                        "hh:mm aa"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Location</h4>

              <div className="flex gap-2.5 items-start">
                <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                  <MapPinIcon className="size-5 text-background" />
                </div>

                <div className="space-y-0.5">
                  <p className="text-base font-medium">
                    {eventInfo.venue.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {`${eventInfo.venue.name}, ${eventInfo.venue.streetAddress}, ${eventInfo.venue.city}, ${eventInfo.venue.state} ${eventInfo.venue.postalCode}, ${eventInfo.venue.country}`}
                  </p>
                  {eventInfo.venue.coordinates && (
                    <Link
                      prefetch={false}
                      href={`https://www.google.com/maps?q=${eventInfo.venue.coordinates.lat},${eventInfo.venue.coordinates.lng}`}
                      target="_blank"
                    >
                      <Button
                        size="sm"
                        variant="link"
                        className="px-0 py-0 has-[>svg]:px-0 w-auto h-auto"
                      >
                        View on map <ChevronRightIcon className="size-4" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Policies</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border rounded-xl space-y-3 p-6">
                  <div>
                    <p className="text-sm font-medium">Age limit</p>
                    <p className="text-sm text-muted-foreground">
                      {eventInfo.minimumAge
                        ? `${eventInfo.minimumAge}+ only`
                        : "Open to all age groups"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium">Ticket Transfer</p>
                    <p className="text-sm text-muted-foreground">
                      {eventInfo.isFree
                        ? "-"
                        : eventInfo.isTransferable
                        ? "Allowed"
                        : "Not Allowed"}
                    </p>
                  </div>
                </div>

                <div className="border rounded-xl p-6">
                  <p className="font-medium text-sm">Refund Policy</p>
                  <div>
                    {eventInfo.isFree ? (
                      <p className="text-muted-foreground text-sm">-</p>
                    ) : (
                      <RichTextRenderer content={eventInfo.refundPolicy} />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Tags</h4>
              {eventInfo.tags.length === 0 ? (
                <div>
                  <p className="text-sm text-muted-foreground">
                    This event doesn&apos;t have any tags assigned.
                  </p>
                </div>
              ) : (
                <div className="flex gap-2 items-center flex-wrap">
                  {eventInfo.tags.map((tag) => {
                    return (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="rounded-full text-xs px-4 py-2"
                      >
                        {tag}
                      </Badge>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-bold">Guests</h4>

              {eventInfo.guests.length === 0 ? (
                <div>
                  <p className="text-sm text-muted-foreground">
                    This event does not have any guests listed at the moment.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2 flex-wrap">
                  {eventInfo.guests.map((guest, idx) => {
                    return (
                      <div
                        key={idx}
                        className="flex gap-2.5 items-center border p-6 rounded-xl shadow-xs sm:w-fit"
                      >
                        <Avatar className="border shadow-xs size-10">
                          <AvatarImage src="" alt="cover" />
                          <AvatarFallback className="text-sm font-bold">
                            {getInitials(guest.name)}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="text-base font-semibold">
                            {guest.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {guest.title}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-bold">Organized By</h4>

              <div className="flex gap-2.5 items-center border p-6 rounded-xl shadow-xs sm:w-fit">
                <Avatar className="border shadow-xs size-10">
                  <AvatarImage src="" alt="cover" />
                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(eventInfo.organizer.name)}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="text-base font-semibold">
                    {eventInfo.organizer.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {eventInfo.organizer.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!isSaleClosed && (
            <>
              {eventInfo.isFree ? (
                <EventTicketRegistrationCard />
              ) : (
                <EventTicketPurchaseCard eventInfo={eventInfo} />
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
