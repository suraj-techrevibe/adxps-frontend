import React from "react";
import Link from "next/link";
import { formatInTimeZone } from "date-fns-tz";
import { CalendarIcon, MapPinIcon } from "lucide-react";

import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";

import { EventInfo } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";
import { getTzAbbreviation } from "@workspace/utils/get-tz-abbrevation";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";

type EventCardProps = {
  eventInfo: EventInfo;
};

export function EventCard({ eventInfo }: EventCardProps) {
  return (
    <Link prefetch={false} href={`/events/${eventInfo.slug}`}>
      <Card className="pt-0 gap-4 w-full h-full">
        <Avatar className="w-full h-auto rounded-none rounded-t-xl aspect-video relative">
          <AvatarImage
            src={eventInfo.cover}
            alt="cover"
            className="object-cover object-center"
          />
          <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
            {getInitials(eventInfo.title)}
          </AvatarFallback>

          {eventInfo.hightlightText && eventInfo.hightlightText.length > 0 && (
            <div className="absolute top-4 left-4 flex gap-2 items-center flex-wrap">
              <Badge className="rounded-full bg-purple-500 dark:bg-purple-600">
                {eventInfo.hightlightText}
              </Badge>
            </div>
          )}

          <div className="absolute bottom-4 right-4 flex gap-2 items-center flex-wrap">
            {eventInfo.categories.map((category) => {
              return (
                <Badge key={category} className="rounded-full">
                  {category}
                </Badge>
              );
            })}
          </div>
        </Avatar>

        <CardHeader>
          <CardTitle className="line-clamp-2">{eventInfo.title}</CardTitle>

          <div className="flex items-center gap-1">
            <CalendarIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {formatInTimeZone(
                eventInfo.schedule.occurrences[0]?.start ?? new Date(),
                eventInfo.schedule.timezone,
                "EEE, dd MMM yyyy, hh:mm aa"
              )}
              &nbsp;({getTzAbbreviation(eventInfo.schedule.timezone)})
            </p>
          </div>

          <div className="flex items-center gap-1">
            <MapPinIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {eventInfo.venue.name}
            </p>
          </div>
        </CardHeader>

        <CardFooter className="flex gap-2 justify-between items-center">
          <h3 className="text-2xl font-extrabold">
            {eventInfo.isFree ? (
              "Free"
            ) : (
              <>
                {eventInfo.currency
                  ? getCurrencySymbol(eventInfo.currency)
                  : ""}
                {eventInfo.tickets.length > 0
                  ? Math.min(...eventInfo.tickets.map((ticket) => ticket.price))
                  : 0}
                <span className="text-sm text-muted-foreground font-normal ml-1">
                  onwards
                </span>
              </>
            )}
          </h3>
        </CardFooter>
      </Card>
    </Link>
  );
}
