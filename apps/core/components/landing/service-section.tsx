"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  Code2Icon,
  Globe2Icon,
  GraduationCapIcon,
  MessageCircleIcon,
  MonitorIcon,
  PlaneIcon,
  SearchIcon,
  SparklesIcon,
  TicketIcon,
} from "lucide-react";

import { services } from "@/constants/services";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@workspace/ui/components/carousel";
import { RemitCurrencyConvertor } from "@/components/landing/remit-currency-convertor";
import { TaxCalculatorWidget } from "@/components/landing/tax-calculator-widget";
import { cn } from "@workspace/ui/lib/utils";

const serviceCards = [
  {
    accent: "#fb9700",
    glow: "bg-[#fff3dd]",
    border: "border-[#f9a11b]/25",
    text: "Flights, hotels, holidays and complete travel assistance.",
  },
  {
    accent: "#8fbd3a",
    glow: "bg-[#eff8e8]",
    border: "border-[#8fbd3a]/25",
    text: "Study abroad guidance, visa support and admission help.",
  },
  {
    accent: "#9555df",
    glow: "bg-[#f2eafe]",
    border: "border-[#9555df]/25",
    text: "Tax filing, financial planning and expert consultation.",
  },
  {
    accent: "#2f91e9",
    glow: "bg-[#eaf4ff]",
    border: "border-[#2f91e9]/25",
    text: "Fast, secure and reliable money transfer solutions.",
  },
  {
    accent: "#e95b80",
    glow: "bg-[#fff0f2]",
    border: "border-[#e95b80]/25",
    text: "Corporate events, ticketing, and full event management.",
  },
  {
    accent: "#28aeb6",
    glow: "bg-[#e9f8f8]",
    border: "border-[#28aeb6]/25",
    text: "Custom software, IT support and digital solutions.",
  },
];

export function ServiceSection() {
  return (
    <section
      id="service-section"
      className="relative overflow-hidden bg-transparent px-6 py-12 sm:py-16 lg:py-20"
    >
      <PlaneIcon className="pointer-events-none absolute left-[19%] top-[26%] hidden size-11 rotate-[-22deg] text-[#fb9700] lg:block" />
      <GraduationCapIcon className="pointer-events-none absolute right-[16%] top-[22%] hidden size-14 text-[#9bcfb6] lg:block" />
      <MonitorIcon className="pointer-events-none absolute right-[10%] top-[40%] hidden size-12 text-[#d8ded8] lg:block" />
      <Code2Icon className="pointer-events-none absolute left-[7%] bottom-[17%] hidden size-8 text-[#28aeb6]/40 lg:block" />

      <div className="mx-auto max-w-[80rem] space-y-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <RevealWrapper>
            <Badge className="gap-2 rounded-full border-[#f9a11b]/20 bg-[#fff7eb] px-5 py-2 text-sm font-semibold text-[#fb9700] shadow-none">
              Trusted All-in-One Agency
            </Badge>
          </RevealWrapper>

          <RevealWrapper>
            <h3 className="font-display text-5xl font-extrabold leading-[0.96] tracking-normal text-[#19145d] sm:text-6xl lg:text-7xl">
              All Your Services,
              <span className="block text-[#fb9700]">One Platform.</span>
            </h3>
          </RevealWrapper>

          <RevealWrapper>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl">
              From travel and visas to taxes and IT, we bring every service you
              need together in one trusted place.
            </p>
          </RevealWrapper>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {services.map((service, index) => {
            const card = serviceCards[index] ?? serviceCards[0]!;
            const Icon = service.icon;

            return (
              <Dialog key={service.id}>
                <RevealWrapper className="h-full">
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        "relative flex h-full min-h-[22rem] w-full flex-col items-center justify-between rounded-[2.5rem] border px-5 pb-6 pt-11 text-center shadow-[0_18px_40px_rgba(25,20,93,0.06)] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        card.border,
                        card.glow
                      )}
                    >
                      <div className="relative flex flex-col items-center gap-5">
                        <div className="relative flex h-32 w-full items-center justify-center">
                          <img
                            src={service.imageUrl}
                            alt={service.title}
                            className="h-32 w-auto object-contain"
                          />
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-display text-xl font-extrabold leading-tight text-[#19145d]">
                            {service.title}
                          </h4>
                          <p className="text-sm leading-6 text-muted-foreground">
                            {card.text}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="grid size-11 place-items-center rounded-full text-white shadow-[0_10px_18px_rgba(25,20,93,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        style={{ backgroundColor: card.accent }}
                      >
                        <ArrowRightIcon className="size-5" />
                      </span>
                    </button>
                  </DialogTrigger>
                </RevealWrapper>

                <DialogContent
                  className={cn(
                    "max-h-[90dvh] overflow-y-auto border-transparent text-[#19145d] sm:max-w-3xl",
                    card.glow
                  )}
                >
                  <DialogHeader>
                    <DialogTitle
                      className="font-display text-3xl"
                      style={{ color: card.accent }}
                    >
                      {service.title}
                    </DialogTitle>
                    <DialogDescription className="text-base leading-7 text-[#19145d]/75">
                      {service.subtitle}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
                    <div className="min-w-0">
                      <ServiceModalWidget
                        accent={card.accent}
                        glowClassName={card.glow}
                        borderClassName={card.border}
                        serviceTitle={service.title}
                      />
                    </div>

                    <div className="space-y-5">
                      <p className="text-base leading-7 text-[#19145d]/80">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={service.buttons.primary.link}
                          prefetch={false}
                        >
                          <Button
                            className="text-white hover:opacity-90"
                            style={{ backgroundColor: card.accent }}
                          >
                            {service.buttons.primary.name}
                          </Button>
                        </Link>

                        {service.buttons.secondary && (
                          <Link
                            href={service.buttons.secondary.link}
                            prefetch={false}
                          >
                            <Button
                              variant="outline"
                              className="border-[#19145d]/25 text-[#19145d] hover:bg-[#19145d]/8 hover:text-[#19145d]"
                            >
                              {service.buttons.secondary.name}
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                  <DialogFooter />
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type ServiceModalWidgetProps = {
  accent: string;
  glowClassName: string;
  borderClassName: string;
  serviceTitle: string;
};

function ServiceModalWidget({
  accent,
  glowClassName,
  borderClassName,
  serviceTitle,
}: ServiceModalWidgetProps) {
  if (serviceTitle === "Travel & Bookings") {
    return <TravelSearchWidget accent={accent} borderClassName={borderClassName} />;
  }

  if (serviceTitle === "Education & Visa") {
    return <EducationVisaWidget accent={accent} borderClassName={borderClassName} />;
  }

  if (serviceTitle === "Taxation & Finance") {
    return <TaxCalculatorWidget accent={accent} borderClassName={borderClassName} />;
  }

  if (serviceTitle === "Remittance") {
    return <RemitCurrencyConvertor accent={accent} borderClassName={borderClassName} />;
  }

  if (serviceTitle === "Events") {
    return <EventOfMonthWidget accent={accent} borderClassName={borderClassName} />;
  }

  if (serviceTitle === "IT Solutions") {
    return (
      <ITSolutionsWidget
        accent={accent}
        glowClassName={glowClassName}
        borderClassName={borderClassName}
      />
    );
  }

  return (
    <div
      className={cn(
        "grid aspect-video w-full place-items-center rounded-2xl border shadow-inner",
        glowClassName,
        borderClassName
      )}
    >
      <SparklesIcon
        aria-hidden="true"
        className="size-24 drop-shadow-md"
        style={{ color: accent }}
      />
    </div>
  );
}

function TravelSearchWidget({
  accent,
  borderClassName,
}: Pick<ServiceModalWidgetProps, "accent" | "borderClassName">) {
  const [tripType, setTripType] = React.useState("RETURN");
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const [departureDate, setDepartureDate] = React.useState("");
  const [returnDate, setReturnDate] = React.useState("");
  const [travelers, setTravelers] = React.useState(1);
  const [returnDateError, setReturnDateError] = React.useState("");
  const returnDateInputRef = React.useRef<HTMLInputElement>(null);

  function getFlightSearchHref(selectedTripType = tripType) {
    const searchParams = new URLSearchParams({
      travelType: selectedTripType,
      ticketCategory: "ECONOMY",
      adults: travelers.toString(),
      children: "0",
      infants: "0",
      departureLocation: from,
      destinationLocation: to,
      ...(departureDate && {
        departureDate: new Date(`${departureDate}T00:00:00`).toDateString(),
      }),
      ...(selectedTripType === "RETURN" &&
        returnDate && {
          returnDate: new Date(`${returnDate}T00:00:00`).toDateString(),
        }),
    });

    return `${process.env.NEXT_PUBLIC_DOMAIN_TRAVEL}/book-flight?${searchParams.toString()}`;
  }

  function handleFlightSearch(event: React.MouseEvent<HTMLAnchorElement>) {
    if (tripType === "RETURN" && !returnDate) {
      event.preventDefault();
      setReturnDateError("Please select a return date.");
      requestAnimationFrame(() => returnDateInputRef.current?.focus());
    }
  }

  return (
    <div className={cn("rounded-2xl border bg-white/70 p-4 text-slate-900", borderClassName)}>
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid size-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: accent }}
        >
          <SearchIcon className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[#19145d]">
            Flight Search
          </p>
          <p className="text-xs text-muted-foreground">
            Start a booking request in AD Travel.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted/60 p-1">
          {["RETURN", "ONE_WAY"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setTripType(option);
                setReturnDateError("");
              }}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                tripType === option ? "bg-white shadow-sm" : "text-muted-foreground"
              )}
            >
              {option === "RETURN" ? "Return" : "One way"}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="From">
            <Input
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              placeholder="Sydney"
            />
          </Field>
          <Field label="To">
            <Input
              value={to}
              onChange={(event) => setTo(event.target.value)}
              placeholder="Kathmandu"
            />
          </Field>
          <Field label="Departure">
            <Input
              type="date"
              value={departureDate}
              onChange={(event) => setDepartureDate(event.target.value)}
              className={cn(!departureDate && "text-muted-foreground")}
            />
          </Field>
          <Field label="Return">
            <Input
              ref={returnDateInputRef}
              type="date"
              disabled={tripType !== "RETURN"}
              value={returnDate}
              onChange={(event) => {
                setReturnDate(event.target.value);
                setReturnDateError("");
              }}
              aria-invalid={!!returnDateError}
              aria-describedby={
                returnDateError ? "return-date-error" : undefined
              }
              className={cn(
                !returnDate && "text-muted-foreground",
                returnDateError &&
                  "border-destructive focus-visible:ring-destructive/20"
              )}
            />
            {returnDateError && (
              <p id="return-date-error" className="text-sm text-destructive">
                {returnDateError}
              </p>
            )}
          </Field>
        </div>

        <Field label="Travelers">
          <Input
            type="number"
            min={1}
            value={travelers}
            onChange={(event) => setTravelers(Number(event.target.value) || 1)}
          />
        </Field>

        <Link
          href={getFlightSearchHref()}
          prefetch={false}
          onClick={handleFlightSearch}
        >
          <Button className="w-full gap-2" style={{ backgroundColor: accent }}>
            Search Flights
            <ArrowRightIcon className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

function EducationVisaWidget({
  accent,
  borderClassName,
}: Pick<ServiceModalWidgetProps, "accent" | "borderClassName">) {
  const [destination, setDestination] = React.useState("Australia");
  const [pathway, setPathway] = React.useState("Student visa");

  return (
    <div className={cn("rounded-2xl border bg-white/70 p-4 text-slate-900", borderClassName)}>
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid size-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: accent }}
        >
          <GraduationCapIcon className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[#19145d]">
            Visa Pathway Planner
          </p>
          <p className="text-xs text-muted-foreground">
            Pick a destination and pathway to start the right consult.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        <Field label="Destination">
          <select
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {["Australia", "Canada", "United Kingdom", "United States"].map(
              (option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              )
            )}
          </select>
        </Field>
        <Field label="Support needed">
          <select
            value={pathway}
            onChange={(event) => setPathway(event.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {["Student visa", "Admission guidance", "Career counselling", "Document review"].map(
              (option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              )
            )}
          </select>
        </Field>

        <div className="rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground">
          AD Consult can help with course selection, document preparation,
          application review, and interview readiness for {destination}.
        </div>

        <Link
          href={`${process.env.NEXT_PUBLIC_DOMAIN_CONSULT}/book-appointment?purpose=${encodeURIComponent(pathway)}&destination=${encodeURIComponent(destination)}`}
          prefetch={false}
        >
          <Button className="w-full gap-2" style={{ backgroundColor: accent }}>
            Book Visa Consultation
            <ArrowRightIcon className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}



type EOMEvent = {
  title: string;
  slug: string;
  cover?: string;
  organizer?: { name?: string };
  venue?: { name?: string; city?: string };
  isFree?: boolean;
  currency?: string;
  tickets?: { price: number }[];
  schedule?: { occurrences?: { start?: string }[] };
};

function getEventPrice(event: EOMEvent) {
  if (event.isFree) return "Free";
  const minPrice =
    event.tickets && event.tickets.length > 0
      ? Math.min(...event.tickets.map((ticket) => ticket.price))
      : 0;
  return `${event.currency ?? "$"} ${minPrice}`;
}

function getEventDate(event: EOMEvent) {
  const start = event.schedule?.occurrences?.[0]?.start;
  if (!start) return "This month";
  return new Date(start).toLocaleDateString("en-AU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getEventVenue(event: EOMEvent) {
  return `${event.venue?.name ?? "Venue"}${
    event.venue?.city ? `, ${event.venue.city}` : ""
  }`;
}

function EventOfMonthWidget({
  accent,
  borderClassName,
}: Pick<ServiceModalWidgetProps, "accent" | "borderClassName">) {
  const [events, setEvents] = React.useState<EOMEvent[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(
    null
  );
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;

    async function loadEOMEvents() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_DOMAIN_API}/events/public?month=&limit=10`
        );
        const data = await response.json();
        if (isMounted) {
          const results = Array.isArray(data?.results) ? data.results : [];
          setEvents(results);
        }
      } catch {
        if (isMounted) {
          setEvents([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadEOMEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  React.useEffect(() => {
    if (!carouselApi) return;

    const handleSelect = () =>
      setActiveSlide(carouselApi.selectedScrollSnap());

    handleSelect();
    carouselApi.on("select", handleSelect);
    carouselApi.on("reInit", handleSelect);

    return () => {
      carouselApi.off("select", handleSelect);
      carouselApi.off("reInit", handleSelect);
    };
  }, [carouselApi]);

  React.useEffect(() => {
    if (!carouselApi || events.length < 2 || isPaused) return;

    const timer = window.setInterval(() => {
      carouselApi.scrollNext();
    }, 3000);

    return () => window.clearInterval(timer);
  }, [carouselApi, events.length, isPaused, activeSlide]);

  const carouselOptions = React.useMemo(
    () => ({ loop: events.length > 1 }),
    [events.length]
  );
  const title =
    events.length > 1 ? "Events of the Month" : "Event of the Month";
  const showCarousel = !isLoading && events.length > 0;
  const showDots = showCarousel && events.length > 1;

  return (
    <div
      className={cn(
        "rounded-2xl border bg-white/70 p-4 text-slate-900",
        borderClassName
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid size-10 shrink-0 place-items-center rounded-xl text-white"
          style={{ backgroundColor: accent }}
        >
          <TicketIcon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="font-display text-lg font-bold text-[#19145d]">
            {title}
          </p>
          <p className="text-xs text-muted-foreground">
            Featured from AD Events.
          </p>
        </div>
        {showCarousel && (
          <Badge
            className="ml-auto shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-semibold shadow-none"
            style={{ color: accent, borderColor: `${accent}40` }}
          >
            {events.length} {events.length === 1 ? "event" : "events"}
          </Badge>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3" aria-hidden="true">
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
          <div className="space-y-2">
            <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-3.5 w-1/2 animate-pulse rounded bg-muted" />
          </div>
          <div className="grid gap-2">
            <div className="h-9 animate-pulse rounded-xl bg-muted" />
            <div className="h-9 animate-pulse rounded-xl bg-muted" />
          </div>
          <div className="h-10 animate-pulse rounded-md bg-muted" />
          <div className="flex justify-center gap-1.5">
            <div className="h-1.5 w-4 animate-pulse rounded-full bg-muted" />
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
          </div>
        </div>
      ) : showCarousel ? (
        <div>
          <Carousel
            className="w-full"
            opts={carouselOptions}
            setApi={setCarouselApi}
          >
            <CarouselContent>
              {events.map((event, index) => (
                <CarouselItem key={event.slug || index} className="pb-1">
                  <Link
                    href={`${process.env.NEXT_PUBLIC_DOMAIN_EVENT}/events/${event.slug}`}
                    prefetch={false}
                    className="group block h-full"
                    aria-label={`View event: ${event.title}`}
                  >
                    <div
                      className={cn(
                        "flex h-full flex-col overflow-hidden rounded-2xl border bg-white/80 transition-colors hover:border-[#e95b80]/45",
                        borderClassName
                      )}
                    >
                      <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-[#fff0f2] to-[#ffe3ea]">
                        {event.cover ? (
                          <img
                            src={event.cover}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="grid h-full place-items-center">
                            <TicketIcon className="size-10 text-[#e95b80]/50" />
                          </div>
                        )}
                        <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#19145d] shadow-sm backdrop-blur">
                          {getEventPrice(event)}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col gap-3 p-4">
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-display text-lg font-bold leading-snug text-[#19145d]">
                            {event.title}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {event.organizer?.name ?? "AD Events"}
                          </p>
                        </div>

                        <div className="grid gap-2 text-sm">
                          <InfoRow
                            icon={CalendarDaysIcon}
                            label={getEventDate(event)}
                          />
                          <InfoRow
                            icon={Globe2Icon}
                            label={getEventVenue(event)}
                          />
                        </div>

                        <span
                          className="mt-auto inline-flex h-10 w-full items-center justify-center gap-2 rounded-md text-sm font-medium text-white transition group-hover:opacity-90"
                          style={{ backgroundColor: accent }}
                        >
                          View Event
                          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {showDots && (
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {events.map((event, index) => (
                <button
                  key={event.slug || `dot-${index}`}
                  type="button"
                  onClick={() => carouselApi?.scrollTo(index)}
                  aria-label={`Go to event ${index + 1}`}
                  aria-current={index === activeSlide}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === activeSlide
                      ? "w-5"
                      : "w-1.5 bg-[#19145d]/25 hover:bg-[#19145d]/45"
                  )}
                  style={
                    index === activeSlide
                      ? { backgroundColor: accent }
                      : undefined
                  }
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          <div className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
            No featured events right now. Open the events portal to browse the
            latest programs.
          </div>
          <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_EVENT}/search`} prefetch={false}>
            <Button className="w-full gap-2" style={{ backgroundColor: accent }}>
              Browse Events
              <ArrowRightIcon className="size-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

function ITSolutionsWidget({
  accent,
  glowClassName,
  borderClassName,
}: Pick<
  ServiceModalWidgetProps,
  "accent" | "glowClassName" | "borderClassName"
>) {
  const [selectedService, setSelectedService] = React.useState("Website");
  const options = ["Website", "Custom software", "IT support", "Automation"];

  return (
    <div className={cn("rounded-2xl border bg-white/70 p-4 text-slate-900", borderClassName)}>
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid size-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: accent }}
        >
          <Code2Icon className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[#19145d]">
            Solution Finder
          </p>
          <p className="text-xs text-muted-foreground">
            Choose the support your business needs.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        <div className="grid grid-cols-2 gap-2">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedService(option)}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm font-semibold transition-colors",
                selectedService === option
                  ? "text-white"
                  : "bg-white text-muted-foreground",
                borderClassName
              )}
              style={
                selectedService === option
                  ? { backgroundColor: accent, borderColor: accent }
                  : undefined
              }
            >
              {option}
            </button>
          ))}
        </div>

        <div className={cn("rounded-xl p-4", glowClassName)}>
          <p className="font-semibold text-[#19145d]">{selectedService}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {["Discovery call", "Scope and timeline", "Design, build and support"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0" style={{ color: accent }} />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_IT}/contact`} prefetch={false}>
          <Button className="w-full gap-2" style={{ backgroundColor: accent }}>
            Request IT Consultation
            <ArrowRightIcon className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label className="text-xs font-semibold text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2">
      <Icon className="size-4 text-muted-foreground" />
      <span>{label}</span>
    </div>
  );
}


