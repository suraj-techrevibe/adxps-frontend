import {
  CalendarCheckIcon,
  CalendarXIcon,
  DoorOpenIcon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import React from "react";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EventInfo } from "@/types/event";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/get-initials";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { convertTo12HourFormat } from "@/lib/convert-to-12hour-format";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type EventDetailViewProps = { eventInfo: EventInfo };

export function EventDetailView({ eventInfo }: EventDetailViewProps) {
  return (
    <section className="w-full max-w-[80rem] mx-auto py-12 px-6 relative">
      <div className="space-y-6">
        <div className="relative bg-gray-100 backdrop-blur-md rounded-2xl max-h-[440px] flex justify-center">
          <Image
            unoptimized={true}
            src={eventInfo.cover}
            alt="cover"
            width={640}
            height={640}
            className="w-full md:max-w-3xl h-auto object-cover rounded-2xl md:rounded-none"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <Badge>{eventInfo.category}</Badge>
              <h1 className="text-4xl font-extrabold">{eventInfo.title}</h1>
              <p className="text-muted-foreground">{eventInfo.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Event Schedule</h4>

              <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-3 md:gap-12 md:items-center">
                  <div className="flex gap-2.5 items-center">
                    <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                      <CalendarCheckIcon className="size-5 text-white" />
                    </div>
                    <div>
                      <p className="text-base font-medium">Start date</p>
                      <p className="text-sm text-muted-foreground">
                        {eventInfo.schedule.start.date},&nbsp;
                        {convertTo12HourFormat(eventInfo.schedule.start.time)}
                        &nbsp; ({eventInfo.schedule.timezone})
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-center">
                    <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                      <CalendarXIcon className="size-5 text-white" />
                    </div>
                    <div>
                      <p className="text-base font-medium">End date</p>
                      <p className="text-sm text-muted-foreground">
                        {eventInfo.schedule.end.date},&nbsp;
                        {convertTo12HourFormat(eventInfo.schedule.end.time)}
                        &nbsp; ({eventInfo.schedule.timezone})
                      </p>
                    </div>
                  </div>
                </div>

                <Alert>
                  <DoorOpenIcon className="text-muted-foreground!" />
                  <AlertDescription>
                    Entry opens at&nbsp;
                    {convertTo12HourFormat(eventInfo.schedule.entry)}
                  </AlertDescription>
                </Alert>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Location</h4>

              <div className="flex gap-2.5 items-center">
                <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                  <MapPinIcon className="size-5 text-white" />
                </div>

                <div>
                  <p className="text-base font-medium">
                    {eventInfo.venue.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {eventInfo.venue.address},&nbsp;
                    {eventInfo.venue.city}
                    ,&nbsp;
                    {eventInfo.venue.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Policies</h4>
              <div className="grid grid-cols-2 gap-4">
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
                      {eventInfo.isTransferable ? "Allowed" : "Not Allowed"}
                    </p>
                  </div>
                </div>

                <div className="border rounded-xl p-6">
                  <p className="font-medium text-sm">Refund Policy</p>
                  <p className="text-muted-foreground text-sm">
                    {eventInfo.refundPolicy}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-bold">Tags</h4>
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
                  <p className="text-sm text-muted-foreground">
                    {eventInfo.organizer.email ?? "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="gap-4 h-fit">
            <CardHeader>
              <CardTitle className="text-xl">Tickets</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {eventInfo.tickets.map((ticket, index) => {
                return (
                  <div key={index} className="border p-4 rounded-lg space-y-2">
                    <div>
                      <h5 className="font-semibold">{ticket.variant}</h5>
                      <h4 className="text-xl font-bold">
                        {ticket.currency} {ticket.price}
                      </h4>
                    </div>

                    <div className="flex gap-4 items-center justify-between">
                      <p className="text-sm text-muted-foreground">Quantity</p>
                      <div className="flex gap-4 items-center">
                        <Button size="icon" variant="outline">
                          <MinusIcon />
                        </Button>
                        <p className="font-semibold">0</p>
                        <Button size="icon" variant="outline">
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>

            <CardFooter>
              <Button className="w-full">Buy Tickets</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
