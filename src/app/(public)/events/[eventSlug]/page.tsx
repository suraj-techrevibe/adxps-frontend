import {
  CalendarIcon,
  ClockIcon,
  DoorOpenIcon,
  IdCardIcon,
  MapPinIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { differenceInHours } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/get-initials";
import { getTzAbbreviation } from "@/lib/get-tz-abbreviation";
import { featuredEvents } from "@/constants/event/featured-events";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type EventDetailPageProps = {
  params: Promise<{
    eventSlug: string;
  }>;
};

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { eventSlug } = await params;
  const eventInfo = featuredEvents.find((event) => event.slug === eventSlug);

  if (!eventInfo) {
    return null;
  }

  return (
    <main className="w-full max-w-[80rem] mx-auto py-12 px-6 relative">
      <div className="space-y-6">
        <div className="relative bg-gray-100 backdrop-blur-md rounded-2xl">
          <Image
            unoptimized={true}
            src={eventInfo.cover}
            alt="cover"
            width={640}
            height={640}
            className="w-full md:max-w-3xl h-auto object-contain mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <Badge>{eventInfo.category}</Badge>
              <h1 className="text-4xl font-extrabold">{eventInfo.title}</h1>
              <p className="text-muted-foreground">{eventInfo.description}</p>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Date & Time</h2>
              <div className="flex gap-2 items-center">
                <CalendarIcon className="size-4" />
                <p className="text-sm font-medium">
                  {formatInTimeZone(
                    eventInfo.schedule.start,
                    eventInfo.schedule.timezone,
                    "EEE, dd MMM yyyy, hh:mm aa"
                  )}
                  &nbsp;-&nbsp;
                  {formatInTimeZone(
                    eventInfo.schedule.end,
                    eventInfo.schedule.timezone,
                    "hh:mm aa"
                  )}
                  &nbsp; ({getTzAbbreviation(eventInfo.schedule.timezone)})
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Location</h2>
              <div className="flex gap-2 items-center">
                <MapPinIcon className="size-4" />
                <div>
                  <p className="text-sm font-medium">{eventInfo.venue.name}</p>
                  <p className="text-sm font-medium text-muted-foreground">
                    {eventInfo.venue.address},&nbsp;{eventInfo.venue.city}
                    ,&nbsp;
                    {eventInfo.venue.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Good to know</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-xl space-y-2 px-6 py-6">
                  <p className="font-semibold">Highlights</p>

                  <div className="flex gap-2 items-center">
                    <ClockIcon className="size-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {differenceInHours(
                        eventInfo.schedule.end,
                        eventInfo.schedule.start
                      )}
                      &nbsp;hours
                    </p>
                  </div>

                  <div className="flex gap-2 items-center">
                    <IdCardIcon className="size-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {eventInfo.minimumAge}+
                    </p>
                  </div>

                  <div className="flex gap-2 items-center">
                    <DoorOpenIcon className="size-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {formatInTimeZone(
                        eventInfo.schedule.entry,
                        eventInfo.schedule.timezone,
                        "hh:mm aa"
                      )}
                    </p>
                  </div>
                </div>

                <div className="border rounded-xl space-y-2 px-6 py-6">
                  <p className="font-semibold">Refund Policy</p>
                  <p className="text-muted-foreground text-sm">
                    {eventInfo.refundPolicy.notes}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Tags</h2>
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
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Organized by</h2>
              <div className="flex gap-4 items-center border px-6 py-6 rounded-xl w-fit">
                <Avatar className="border shadow-xs size-10">
                  <AvatarImage src="" alt="cover" />
                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(eventInfo.organizer.name)}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="text-sm font-semibold">
                    {eventInfo.organizer.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {eventInfo.organizer.email ?? "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="border rounded-xl px-6 py-6 flex gap-2 justify-between items-center">
              <p className="text-2xl font-extrabold">
                $
                {eventInfo.tickets.length > 0
                  ? Math.min(...eventInfo.tickets.map((ticket) => ticket.price))
                  : 0}
              </p>
              <Link
                prefetch={false}
                href={eventInfo.redirectUrl}
                target="_blank"
              >
                <Button>Get tickets</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
