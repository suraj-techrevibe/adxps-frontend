"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  ExternalLink,
  Info,
  MapPin,
  Navigation,
  RefreshCw,
  Share2,
  Ticket,
  UserRoundCheck,
  Users,
  Music2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { isBefore } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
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
import { EventInfo } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";

type Props = { eventInfo: EventInfo };

function toGCalDate(iso: string) {
  return iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "").replace(/Z*$/, "Z");
}

export function EventDetailViewNew({ eventInfo }: Props) {
  const [isMobileBookingOpen, setIsMobileBookingOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const occurrences = eventInfo.schedule?.occurrences ?? [];
  const firstOccurrence = occurrences[0];
  const lastOccurrence = occurrences[occurrences.length - 1];
  const timezone = eventInfo.schedule?.timezone || "Australia/Sydney";
  const isSaleClosed = lastOccurrence
    ? isBefore(new Date(lastOccurrence.end), new Date())
    : false;
  const relatedEvents = eventInfo.relatedEvents ?? [];
  const partnersAndCommunities = eventInfo.partnersAndCommunities ?? [];
  const organizerName = eventInfo.organizer?.name ?? "Event organizer";
  const normalizedTags = [...new Set((eventInfo.tags ?? [])
    .flatMap((tag) => tag.split(","))
    .map((tag) => tag.trim())
    .filter(Boolean))];
  const venueAddress = [
    eventInfo.venue?.name,
    eventInfo.venue?.streetAddress,
    eventInfo.venue?.city,
    eventInfo.venue?.state,
  ].filter(Boolean).join(", ");
  const coordinates = eventInfo.venue?.coordinates;
  const mapQuery = coordinates?.lat != null && coordinates?.lng != null
    ? `${coordinates.lat},${coordinates.lng}`
    : venueAddress;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const showStandardTickets = !(
    eventInfo.allowCustomPrice && eventInfo.customPriceAmounts?.includes(0)
  );

  const displayDate = firstOccurrence
    ? formatInTimeZone(firstOccurrence.start, timezone, "EEEE, d MMMM yyyy")
    : "Date to be announced";
  const displayTime = firstOccurrence
    ? `${formatInTimeZone(firstOccurrence.start, timezone, "h:mm a")} – ${formatInTimeZone(firstOccurrence.end, timezone, "h:mm a")}`
    : "Time to be announced";

  const handleAddToCalendar = () => {
    if (!firstOccurrence || !lastOccurrence) return;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: eventInfo.title,
      details: eventInfo.description ?? "",
      location: venueAddress,
      dates: `${toGCalDate(firstOccurrence.start)}/${toGCalDate(lastOccurrence.end)}`,
      ctz: timezone,
    });
    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener,noreferrer");
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: eventInfo.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      return;
    }
  };

  const organizer = (
    <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-5 shadow-none dark:border-border dark:bg-card">
      <p className="mb-4 text-sm font-bold text-[#101f49] dark:text-foreground">Organized by</p>
      <div className="flex items-center gap-3">
        <Avatar className="size-12 shrink-0 border border-[#e8ddcc]">
          <AvatarImage src={eventInfo.organizer?.avatar || ""} alt={organizerName} />
          <AvatarFallback className="bg-[#fff0d8] font-bold text-[#d78100]">
            {getInitials(organizerName)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#101f49] dark:text-foreground">{organizerName}</p>
          {eventInfo.organizer?.email && <p className="truncate text-xs text-muted-foreground">{eventInfo.organizer?.email}</p>}
        </div>
      </div>
      {partnersAndCommunities.length > 0 && (
        <div className="mt-5 border-t pt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Community & Partners</p>
          <div className="space-y-3">
            {partnersAndCommunities.map((partner, i) => (
              <div key={`${partner.name}-${i}`} className="flex items-center gap-3">
                <Avatar className="size-9 border">
                  <AvatarImage src={partner.avatar || ""} alt={partner.name} />
                  <AvatarFallback className="text-xs">{getInitials(partner.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{partner.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{partner.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section className="relative w-full bg-[#fff5e6] pb-24 text-[#0b1d46] dark:bg-background dark:text-foreground lg:pb-16">
      <div className="mx-auto max-w-[1320px] px-4 pt-4 sm:px-6 lg:px-8">
        {isSaleClosed && (
          <Alert variant="destructive" className="mb-5 rounded-xl">
            <AlertCircle className="size-4" />
            <AlertTitle>Sales for this event are now closed.</AlertTitle>
          </Alert>
        )}
        <div className="relative isolate overflow-hidden rounded-[22px] bg-[#fff2df] shadow-none">
          <div className="absolute inset-0 scale-110 bg-cover bg-center opacity-0 blur-3xl" style={{ backgroundImage: `url("${eventInfo.cover}")` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff1db] via-[#fff5e8] to-[#fff8ee]" />
          <div className="relative grid min-h-[310px] grid-cols-1 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:min-h-[400px]">
            <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden bg-[#fff8ec]/5 md:min-h-[350px]">
              <Image
                unoptimized
                src={eventInfo.cover}
                alt={eventInfo.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-contain object-center"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 text-[#101f49] sm:px-9 lg:px-12 lg:py-10">
              <div className="mb-4 flex flex-wrap gap-2">
                {(eventInfo.categories ?? []).slice(0, 3).map((category) => (
                  <span key={category} className="rounded-full border border-[#e3d4c2] bg-[#fff8ec] px-3 py-1 text-xs font-medium text-[#26315c]">{category}</span>
                ))}
              </div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#d78100]">Live in {eventInfo.venue?.city || "Australia"}</p>
              <h1 className="max-w-[680px] text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl xl:text-[39px]">{eventInfo.title}</h1>
              <div className="mt-6 grid gap-3 text-sm text-[#49516d] sm:grid-cols-2">
                <span className="flex items-start gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0 text-[#ed9106]" />{displayDate}</span>
                <span className="flex items-start gap-2"><Clock3 className="mt-0.5 size-4 shrink-0 text-[#ed9106]" />{displayTime}</span>
                {eventInfo.venue?.name && <span className="flex items-start gap-2 sm:col-span-2"><MapPin className="mt-0.5 size-4 shrink-0 text-[#ed9106]" />{eventInfo.venue.name}</span>}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button onClick={() => document.getElementById("event-booking")?.scrollIntoView({ behavior: "smooth", block: "center" })} className="hidden rounded-xl bg-[#f5a009] px-6 font-bold text-[#101f49] shadow-none hover:bg-[#fbbf24] lg:inline-flex">Explore Tickets <ArrowRight className="ml-2 size-4" /></Button>
                <Button variant="outline" onClick={handleAddToCalendar} disabled={!firstOccurrence} className="rounded-xl border-[#d9c9b5] bg-[#fff8ec] text-[#101f49] hover:border-[#e7b363] hover:bg-[#fff1dc] hover:text-[#101f49]"><CalendarDays className="mr-2 size-4" /> Add to Calendar</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#747683] dark:text-muted-foreground">
          <span>Events</span>
          <ArrowRight className="size-3" />
          <span className="max-w-[75vw] truncate font-medium text-[#101f49] dark:text-foreground">{eventInfo.title}</span>
        </div>

        <div className="mt-6 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_345px] xl:grid-cols-[minmax(0,1fr)_370px] xl:gap-10">
          <main className="min-w-0 space-y-8">
            <div className="flex items-center justify-between gap-3 border-b border-[#e8ddcc] pb-4 dark:border-border">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d78100] dark:text-[#ed9106]">Event overview</p>
              <Button variant="outline" onClick={handleShare} className="h-9 shrink-0 rounded-xl border-[#efd4ac] bg-[#fff0d8] px-4 font-semibold text-[#9a4200] hover:border-[#e5be7e] hover:bg-[#ffe8c3] hover:text-[#9a4200] dark:border-orange-800 dark:bg-card dark:text-[#d78100]">
                {copied ? <Check className="mr-2 size-4" /> : <Share2 className="mr-2 size-4" />}
                {copied ? "Link copied" : "Share Event"}
              </Button>
            </div>

            {eventInfo.description && (
              <div>
                <h2 className="mb-4 text-xl font-extrabold">About This Event</h2>
                <div className="prose prose-sm max-w-none leading-relaxed text-[#6e7180] dark:prose-invert dark:text-muted-foreground sm:prose-base">
                  <RichTextRenderer content={eventInfo.description} />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] px-3 py-5 text-center shadow-none dark:border-border dark:bg-card">
                <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-2xl bg-[#fff0d8] text-[#ed9106]"><Music2 className="size-6" /></span>
                <p className="text-sm font-bold">Live Performance</p>
                <p className="mt-1 text-xs text-muted-foreground">Experience it in person</p>
              </div>
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] px-3 py-5 text-center shadow-none dark:border-border dark:bg-card">
                <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-2xl bg-[#fff0d8] text-[#ed9106]"><CalendarDays className="size-6" /></span>
                <p className="text-sm font-bold">Save the Date</p>
                <p className="mt-1 text-xs text-muted-foreground">{firstOccurrence ? formatInTimeZone(firstOccurrence.start, timezone, "d MMM yyyy") : "To be announced"}</p>
              </div>
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] px-3 py-5 text-center shadow-none dark:border-border dark:bg-card">
                <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-2xl bg-[#fff0d8] text-[#ed9106]"><MapPin className="size-6" /></span>
                <p className="text-sm font-bold">Event Venue</p>
                <p className="mt-1 truncate text-xs text-muted-foreground">{eventInfo.venue?.city || eventInfo.venue?.name || "To be announced"}</p>
              </div>
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] px-3 py-5 text-center shadow-none dark:border-border dark:bg-card">
                <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-2xl bg-[#fff0d8] text-[#ed9106]"><Users className="size-6" /></span>
                <p className="text-sm font-bold">Admission</p>
                <p className="mt-1 text-xs text-muted-foreground">{eventInfo.minimumAge ? `${eventInfo.minimumAge}+ admission` : "All ages"}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-4 shadow-none sm:p-5 dark:border-border dark:bg-card">
                <div className="mb-3 flex items-center gap-2"><CalendarDays className="size-5 text-[#ed9106]" /><h2 className="text-base font-bold">Date & Time</h2></div>
                <div className="space-y-4">
                  {occurrences.map((occurrence, index) => (
                    <div key={`${occurrence.start}-${index}`} className="space-y-1 border-b border-[#eee3d2] pb-3 last:border-0 last:pb-0 dark:border-border">
                      {occurrences.length > 1 && <p className="text-xs font-semibold uppercase tracking-wide text-[#d78100]">Day {index + 1}</p>}
                      <p className="text-sm font-semibold">{formatInTimeZone(occurrence.start, timezone, "EEEE, d MMMM yyyy")}</p>
                      <p className="text-sm text-muted-foreground">{formatInTimeZone(occurrence.start, timezone, "h:mm a")} – {formatInTimeZone(occurrence.end, timezone, "h:mm a")}</p>
                      {occurrence.entry && <p className="text-xs text-muted-foreground">Doors: {formatInTimeZone(occurrence.entry, timezone, "h:mm a")}</p>}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-4 shadow-none sm:p-5 dark:border-border dark:bg-card">
                <div className="mb-3 flex items-center gap-2"><MapPin className="size-5 text-[#ed9106]" /><h2 className="text-base font-bold">Location</h2></div>
                <p className="text-sm font-semibold">{eventInfo.venue?.name || "Venue to be announced"}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{[eventInfo.venue?.streetAddress, eventInfo.venue?.city, eventInfo.venue?.state].filter(Boolean).join(", ")}</p>
                {venueAddress && (
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#d78100] hover:underline">
                    Get Directions <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
              <div className="flex h-full flex-col rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-5 shadow-none sm:p-6 dark:border-border dark:bg-card">
                <div className="mb-4 flex items-center gap-3 border-b border-[#eee3d2] pb-3 dark:border-border">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0d8] text-[#d78100] dark:bg-orange-950/30"><Ticket className="size-5" /></span>
                  <h2 className="text-base font-bold tracking-tight text-[#101f49] dark:text-foreground">Event Details</h2>
                </div>
                <div className="divide-y divide-[#eee3d2] dark:divide-border">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 first:pt-0">
                    <span className="flex items-center gap-2 text-sm text-[#747683]"><UserRoundCheck className="size-4 shrink-0" />Age Limit</span>
                    <span className="text-right text-sm font-semibold text-[#101f49] dark:text-foreground">{eventInfo.minimumAge ? `${eventInfo.minimumAge}+ only` : "All ages welcome"}</span>
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
                    <span className="flex items-center gap-2 text-sm text-[#747683]"><RefreshCw className="size-4 shrink-0" />Ticket Transfer</span>
                    <span className="text-right text-sm font-semibold text-[#101f49] dark:text-foreground">{eventInfo.isTransferable ? "Allowed" : "Not allowed"}</span>
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-4 py-3 last:pb-0">
                    <span className="flex items-center gap-2 text-sm text-[#747683]"><Users className="size-4 shrink-0" />Organizer</span>
                    <span className="min-w-0 text-right text-sm font-semibold leading-relaxed text-[#101f49] dark:text-foreground">{organizerName}</span>
                  </div>
                </div>
              </div>
              <div className="flex h-full flex-col rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-5 shadow-none sm:p-6 dark:border-border dark:bg-card">
                <div className="mb-4 flex items-center gap-3 border-b border-[#eee3d2] pb-3 dark:border-border">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0d8] text-[#ed9106] dark:bg-blue-950/30"><Info className="size-5" /></span>
                  <h2 className="text-base font-bold tracking-tight text-[#101f49] dark:text-foreground">Important Information</h2>
                </div>
                {eventInfo.policy ? (
                  <div className="prose prose-sm max-w-none text-sm leading-6 text-[#6e7180] dark:prose-invert dark:text-muted-foreground [&_li]:my-1.5 [&_li]:pl-0.5 [&_p]:my-2 [&_ul]:my-2 [&_ul]:space-y-1.5 [&_ol]:my-2 [&_ol]:space-y-1.5"><RichTextRenderer content={eventInfo.policy} /></div>
                ) : (
                  <p className="text-sm leading-7 text-muted-foreground">Please review event and venue requirements before attending.</p>
                )}
              </div>
            </div>

            {venueAddress && (
              <div className="grid overflow-hidden rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] shadow-none dark:border-border dark:bg-card md:grid-cols-[38%_62%]">
                <div className="flex flex-col justify-center bg-[#202e64] p-6 text-white sm:p-7">
                  <h2 className="text-lg font-bold text-white">Venue Location</h2>
                  <div className="mt-5 flex items-start gap-3">
                    <MapPin className="mt-0.5 size-6 shrink-0 text-[#f5a009]" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">{eventInfo.venue?.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#e8e9f3]">{[eventInfo.venue?.streetAddress, eventInfo.venue?.city, eventInfo.venue?.state].filter(Boolean).join(", ")}</p>
                    </div>
                  </div>
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#f5a009] px-4 py-2.5 text-sm font-bold text-[#101f49] transition-colors hover:bg-[#fbbf24]"><Navigation className="size-4" />Get Directions</a>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" className="group relative block min-h-[260px] w-full bg-[#f6ecdf] text-left" aria-label="Open venue map">
                      <iframe title={`Map of ${eventInfo.venue?.name}`} src={mapUrl} className="pointer-events-none absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                      <span className="absolute bottom-4 right-4 rounded-lg bg-[#fff8ec] px-3 py-2 text-xs font-semibold text-slate-900 shadow-none group-hover:bg-[#fff1dc]">Expand map</span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-4xl">
                    <DialogHeader><DialogTitle>{eventInfo.venue?.name}</DialogTitle></DialogHeader>
                    <iframe title="Expanded venue map" src={mapUrl} className="h-[55vh] w-full rounded-xl border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </main>

          <aside className="hidden min-w-0 space-y-4 lg:block">
            <div className="sticky top-24 space-y-4">
              {!isSaleClosed && (
                <div id="event-booking" className="scroll-mt-28 rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-5 shadow-none dark:border-border dark:bg-card">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2"><Ticket className="size-5 text-[#ed9106]" /><h2 className="text-lg font-extrabold">Get Your Tickets</h2></div>
                    <span className="rounded-full bg-[#f6f0df] px-2 py-1 text-[10px] font-semibold text-emerald-700">Booking options</span>
                  </div>
                  <div className="space-y-3 [&_*]:!shadow-none [&_button]:transition-colors [&_button.bg-primary]:!bg-[#f5a009] [&_button.bg-primary]:!text-[#101f49] [&_button.bg-primary]:hover:!bg-[#fbbf24]">{showStandardTickets && <EventTicketActionCard eventInfo={eventInfo} />}<EventCustomPriceCard eventInfo={eventInfo} /></div>
                  <p className="mt-4 flex items-center gap-2 border-t border-[#eee3d2] pt-3 text-xs text-[#747683]"><ShieldCheck className="size-4 text-emerald-600" />Ticketing handled through the event's available booking option</p>
                </div>
              )}
              {organizer}
              <div className="rounded-2xl border border-[#e8ddcc] bg-[#fff8ec] p-5 shadow-none dark:border-border dark:bg-card">
                <p className="mb-3 text-sm font-bold">Share This Event</p>
                <Button onClick={handleShare} variant="outline" className="w-full rounded-xl border-[#efd4ac] bg-[#fff0d8] text-[#9a4200] hover:bg-[#ffe8c3]">{copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}{copied ? "Link copied" : "Copy or share link"}</Button>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-5 lg:hidden">{organizer}</div>

        {relatedEvents.length > 0 && (
          <div className="mt-12 border-t border-[#e8ddcc] pt-9 dark:border-border">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold sm:text-2xl">Similar Events</h2></div>
            <Carousel opts={{ align: "start", dragFree: true, loop: false }} className="w-full">
              <CarouselContent className="-ml-3">
                {relatedEvents.map((event) => (
                  <CarouselItem key={event.id} className="basis-[85%] pl-3 sm:basis-[48%] md:basis-[33%] lg:basis-[25%]">
                    <EventCard eventInfo={event} variant="related" />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 hidden shadow-none sm:flex" />
              <CarouselNext className="-right-4 hidden shadow-none sm:flex" />
            </Carousel>
          </div>
        )}

        {normalizedTags.length > 0 && (
          <div className="mt-10"><h2 className="mb-4 text-lg font-extrabold">Event Tags</h2><div className="flex flex-wrap gap-2">{normalizedTags.map((tag) => <Badge key={tag} variant="outline" className="rounded-full border-[#e8ddcc] px-3 py-1 text-xs font-normal text-[#6e7180] dark:border-border dark:text-muted-foreground">{tag}</Badge>)}</div></div>
        )}
      </div>

      {!isSaleClosed && (
        <>
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e8ddcc] bg-[#fff8ec]/95 px-4 py-3 shadow-none backdrop-blur lg:hidden dark:border-border dark:bg-background/95">
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-3"><div className="min-w-0"><p className="truncate text-sm font-bold">{eventInfo.title}</p><p className="text-xs text-muted-foreground">Select tickets to continue</p></div><Button onClick={() => setIsMobileBookingOpen(true)} className="shrink-0 rounded-xl bg-[#f5a009] px-5 font-bold text-[#101f49] hover:bg-[#fbbf24]">Get Tickets <ArrowRight className="ml-2 size-4" /></Button></div>
          </div>
          <Drawer open={isMobileBookingOpen} onOpenChange={setIsMobileBookingOpen}>
            <DrawerContent><DrawerHeader><DrawerTitle>{eventInfo.title}</DrawerTitle><DrawerDescription>Choose your ticket options</DrawerDescription></DrawerHeader><div className="max-h-[65vh] space-y-4 overflow-y-auto px-4 pb-4 [&_*]:!shadow-none">{showStandardTickets && <EventTicketActionCard eventInfo={eventInfo} hideMobileUI />}<EventCustomPriceCard eventInfo={eventInfo} hideMobileUI /></div><DrawerFooter><Button variant="outline" onClick={() => setIsMobileBookingOpen(false)}>Close</Button></DrawerFooter></DrawerContent>
          </Drawer>
        </>
      )}
    </section>
  );
}
