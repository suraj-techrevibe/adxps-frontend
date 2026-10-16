"use client";

import {
  AlertCircleIcon,
  CalendarCheckIcon,
  ChevronRightIcon,
  CloudAlertIcon,
  DoorOpenIcon,
  EllipsisVerticalIcon,
  Loader2Icon,
  MapPinIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { isBefore } from "date-fns";
import { useParams } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { ViewLayout } from "@/components/layout/view-layout";
import { Separator } from "@workspace/ui/components/separator";
import { Alert, AlertTitle } from "@workspace/ui/components/alert";
import { RichTextRenderer } from "@/rich-text-editor/rich-text-renderer";
import { EventBookingFormDialog } from "@/components/event/event-booking-form-dialog";

import { cn } from "@workspace/ui/lib/utils";
import { EventStatusEnum } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";
import { useGetEventByIdQuery } from "@/store/api/event-api";
import { getTzAbbreviation } from "@workspace/utils/get-tz-abbrevation";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";

export function EventDetailView() {
  const params = useParams<{ eventId: string }>();
  const [isBookEventDialogOpen, setIsBookEventDialogOpen] =
    React.useState<boolean>(false);

  const {
    data: eventInfo,
    isLoading,
    isSuccess,
  } = useGetEventByIdQuery(params.eventId);

  const isSaleClosed =
    isSuccess && eventInfo.schedule.occurrences.length > 0
      ? isBefore(
          new Date(
            eventInfo.schedule.occurrences[
              eventInfo.schedule.occurrences.length - 1
            ]?.end ?? "",
          ),
          new Date(),
        )
      : false;

  return (
    <ViewLayout
      title="Event Detail"
      subtitle="Here's a detailed information about an event."
      fallbackRoute="/events"
      action={
        <ActionButton
          isDisabled={
            !isSuccess ||
            eventInfo.isFree ||
            eventInfo.isExternalEvent ||
            eventInfo.status !== EventStatusEnum.PUBLISHED ||
            isSaleClosed
          }
          handleBookEvent={() => setIsBookEventDialogOpen(true)}
        />
      }
    >
      {isLoading ? (
        <div className="w-full py-12 flex justify-center items-center">
          <Loader2Icon className="size-5 animate-spin" />
        </div>
      ) : !isSuccess ? (
        <div className="flex flex-col gap-2 items-center justify-center py-12">
          <CloudAlertIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">Unable to load event</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              The specified event could not be found. Please verify that the
              event ID is correct and try again.
            </p>
          </div>
        </div>
      ) : (
        <section className="w-full mx-auto relative">
          {eventInfo.status !== EventStatusEnum.PUBLISHED ? (
            <Alert
              variant="default"
              className={cn(
                "flex justify-center mb-3 bg-transparent",
                eventInfo.status === EventStatusEnum.DRAFT
                  ? "border-primary text-primary"
                  : "border-destructive text-destructive",
              )}
            >
              <AlertCircleIcon />
              <AlertTitle>
                {eventInfo.status === EventStatusEnum.DRAFT
                  ? "The following event is in draft."
                  : "The following event is archived."}
              </AlertTitle>
            </Alert>
          ) : (
            <>
              {isSaleClosed && (
                <Alert
                  variant="destructive"
                  className="flex justify-center border-destructive mb-3 bg-transparent"
                >
                  <AlertCircleIcon />
                  <AlertTitle>
                    Reservation for this event are now closed.
                  </AlertTitle>
                </Alert>
              )}
            </>
          )}

          {eventInfo.isExternalEvent && (
            <Alert
              variant="default"
              className="flex justify-center mb-3 border-amber-400 text-amber-600 bg-transparent"
            >
              <AlertCircleIcon />
              <AlertTitle>
                This event is hosted on an external platform. The registration
                link is available&nbsp;
                <Link
                  prefetch={false}
                  href={eventInfo.redirectLink ?? ""}
                  target="_blank"
                  className="underline"
                >
                  here
                </Link>
                .
              </AlertTitle>
            </Alert>
          )}

          <div className="space-y-6">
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

            <div className="flex flex-col gap-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {eventInfo.hightlightText &&
                    eventInfo.hightlightText.length > 0 && (
                      <Badge className="bg-purple-500 dark:bg-purple-600">
                        {eventInfo.hightlightText}
                      </Badge>
                    )}

                  {eventInfo.categories.map((category) => {
                    return <Badge key={category}>{category}</Badge>;
                  })}
                </div>

                <h1 className="text-4xl font-extrabold">{eventInfo.title}</h1>
                <RichTextRenderer content={eventInfo.description} />
              </div>

              <div className="space-y-3">
                <h4 className="text-xl font-bold">Date & Time</h4>

                <div
                  className={cn(
                    "flex flex-col gap-4",
                    eventInfo.schedule.occurrences.length > 1 &&
                      "border p-4 rounded-xl",
                  )}
                >
                  {eventInfo.schedule.occurrences.map((occurence, index) => {
                    return (
                      <div key={index}>
                        {eventInfo.schedule.occurrences.length > 1 && (
                          <h4 className="font-bold text-base mb-2">
                            Day {index + 1}
                          </h4>
                        )}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div className="flex gap-2.5 items-start">
                            <div className="size-10 bg-primary rounded-lg flex justify-center items-center shrink-0">
                              <CalendarCheckIcon className="size-5 text-background" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">Schedule on</p>
                              <p className="text-sm text-muted-foreground">
                                {formatInTimeZone(
                                  occurence.start,
                                  eventInfo.schedule.timezone,
                                  "EEE, dd MMM yyyy, hh:mm aa",
                                )}
                                {formatInTimeZone(
                                  occurence.end,
                                  eventInfo.schedule.timezone,
                                  " - hh:mm aa",
                                )}
                                &nbsp;(
                                {getTzAbbreviation(eventInfo.schedule.timezone)}
                                )
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2.5 items-start">
                            <div className="size-10 bg-primary rounded-lg flex justify-center items-center shrink-0">
                              <DoorOpenIcon className="size-5 text-background" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">
                                Door opens at
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {formatInTimeZone(
                                  occurence.entry,
                                  eventInfo.schedule.timezone,
                                  "hh:mm aa",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>

                        {eventInfo.schedule.occurrences.length > 1 &&
                          index < eventInfo.schedule.occurrences.length - 1 && (
                            <Separator className="mt-4" />
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xl font-bold">Location</h4>

                <div className="flex gap-2.5 items-start">
                  <div className="size-10 bg-primary rounded-lg flex justify-center items-center shrink-0">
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
                <h4 className="text-xl font-bold">Tickets</h4>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ticket Type</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Booking Fee</TableHead>
                      <TableHead>Sales</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eventInfo.tickets.map((ticket) => (
                      <TableRow key={ticket.variant}>
                        <TableCell>{ticket.variant}</TableCell>
                        <TableCell>
                          {eventInfo.isFree
                            ? "Free"
                            : `${eventInfo.currency && getCurrencySymbol(eventInfo.currency)}${ticket.price}`}
                        </TableCell>
                        <TableCell>
                          {eventInfo.isFree
                            ? "-"
                            : `${eventInfo.currency && getCurrencySymbol(eventInfo.currency)}${ticket.bookingFee}`}
                        </TableCell>
                        <TableCell>
                          {!ticket.isLimited
                            ? "-"
                            : `${ticket.sold}/${ticket.total}`}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-3">
                <h4 className="text-xl font-bold">Additional Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <p className="font-medium text-sm">Policy</p>

                    {!eventInfo.policy ? (
                      <p className="text-muted-foreground text-sm">-</p>
                    ) : (
                      <RichTextRenderer content={eventInfo.policy} />
                    )}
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

              <div className="space-y-4">
                <h4 className="text-lg font-bold">
                  Our Partners and Communities
                </h4>

                {eventInfo.partnersAndCommunities.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    This event does not have any partners or communities listed
                    at the moment.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {eventInfo.partnersAndCommunities.map((guest, idx) => {
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3 rounded-xl border bg-card p-3 sm:p-4 hover:shadow-sm transition-shadow"
                        >
                          <Avatar className="size-10 sm:size-12 border shadow-xs shrink-0">
                            <AvatarImage
                              src={guest.avatar || ""}
                              alt={guest.name}
                            />
                            <AvatarFallback className="text-sm font-bold">
                              {getInitials(guest.name)}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-semibold truncate">
                              {guest.name}
                            </p>
                            <Badge
                              variant="secondary"
                              className="text-[11px] px-2 py-0 h-5 font-normal mt-0.5"
                            >
                              {guest.role}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold">Organized By</h4>

                <div className="flex items-center gap-4 rounded-xl border bg-card p-4 sm:p-5">
                  <Avatar className="size-14 sm:size-16 border-2 border-primary/20 shadow-sm">
                    <AvatarImage
                      src={eventInfo.organizer.avatar || ""}
                      alt={eventInfo.organizer.name}
                    />
                    <AvatarFallback className="text-base sm:text-lg font-bold">
                      {getInitials(eventInfo.organizer.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="space-y-0.5">
                    <p className="text-base sm:text-lg font-semibold">
                      {eventInfo.organizer.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {eventInfo.organizer.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <EventBookingFormDialog
            eventInfo={eventInfo}
            isDialogOpen={isBookEventDialogOpen}
            handleChangeDialog={(value) => setIsBookEventDialogOpen(value)}
          />
        </section>
      )}
    </ViewLayout>
  );
}

function ActionButton({
  isDisabled,
  handleBookEvent,
}: {
  isDisabled: boolean;
  handleBookEvent: () => void;
}) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild disabled={isDisabled}>
        <Button variant="outline" size="icon">
          <EllipsisVerticalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={handleBookEvent}>
          Book event
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
