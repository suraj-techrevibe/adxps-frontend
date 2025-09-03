import React from "react";
import Link from "next/link";
import { CalendarIcon, MapPinIcon } from "lucide-react";

import { EventInfo } from "@/types/event";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/get-initials";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { convertTo12HourFormat } from "@/lib/convert-to-12hour-format";

type EventCardProps = {
  eventInfo: EventInfo;
};

export function EventCard({ eventInfo }: EventCardProps) {
  return (
    <Link prefetch={false} href={`/events/${eventInfo.slug}`}>
      <Card className="pt-0 gap-4 relative w-full h-full">
        <Avatar className="w-full h-48 rounded-none rounded-t-xl">
          <AvatarImage
            src={eventInfo.cover}
            alt="cover"
            className="object-cover object-center w-full h-full"
          />
          <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
            {getInitials(eventInfo.title)}
          </AvatarFallback>
        </Avatar>

        <Badge className="absolute top-4 right-4 rounded-full">
          {eventInfo.category}
        </Badge>

        <CardHeader>
          <CardTitle className="line-clamp-2">{eventInfo.title}</CardTitle>

          <div className="flex items-center gap-1">
            <CalendarIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {eventInfo.schedule.start.date},&nbsp;
              {convertTo12HourFormat(eventInfo.schedule.start.time)}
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
          <h3 className="text-3xl font-extrabold">
            $
            {eventInfo.tickets.length > 0
              ? Math.min(...eventInfo.tickets.map((ticket) => ticket.price))
              : 0}
            <span className="text-sm text-muted-foreground font-normal ml-1">
              onwards
            </span>
          </h3>
        </CardFooter>
      </Card>
    </Link>
  );
}
