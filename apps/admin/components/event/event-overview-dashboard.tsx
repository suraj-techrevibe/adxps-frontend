"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Spinner } from "@workspace/ui/components/spinner";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@workspace/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  CalendarCheck,
  CheckIcon,
  ChevronDown,
  DollarSign,
  RefreshCw,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  Chart as ChartJS,
  ArcElement,
  Legend,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

import { useGetEventAnalyticsQuery } from "@/store/api/analytics-api";
import type {
  EventAnalyticsPeriod,
  EventAnalyticsEventItem,
} from "@/store/api/analytics-api";
import { useGetEventsQuery } from "@/store/api/event-api";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import { cn } from "@workspace/ui/lib/utils";

ChartJS.register(ArcElement, Tooltip, Legend);

const PERIOD_OPTIONS: Array<{ value: EventAnalyticsPeriod; label: string }> = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "1y", label: "Last 1 year" },
];

const CHART_COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a8",
  "#f97316",
  "#6366f1",
  "#0ea5e9",
];

const ALL_EVENTS_VALUE = "all-events";

const formatCurrency = (amount?: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(amount ?? 0);

const formatDate = (value?: string) =>
  value
    ? new Intl.DateTimeFormat("en-AU", {
        dateStyle: "medium",
      }).format(new Date(value))
    : "—";

const formatStatus = (value?: string) =>
  value
    ? value
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "—";

const getErrorMessage = (error: unknown): string => {
  if (!error) return "";
  const message =
    (error as { data?: { message?: string } }).data?.message ||
    (error as { message?: string })?.message;
  return message || "Failed to load event analytics data.";
};

const SkeletonStatCard = () => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-4 w-4" />
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-3 w-28" />
      </div>
    </CardContent>
  </Card>
);

const SkeletonListCard = () => (
  <Card className="col-span-3">
    <CardHeader>
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-4 w-56" />
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {[...Array(5)].map((_, index) => (
          <div key={index} className="flex justify-between items-center p-3 border rounded">
            <Skeleton className="h-4 w-20" />
            <div className="text-right">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const EventOverviewDashboard: React.FC = () => {
  const [period, setPeriod] = useState<EventAnalyticsPeriod>("30d");
  const [selectedEventId, setSelectedEventId] = useState<string | undefined>(
    undefined
  );
  const [selectedEventMeta, setSelectedEventMeta] = useState<
    | { title: string; organizerName: string }
    | undefined
  >(undefined);
  const [searchText, setSearchText] = useState<string>("");
  const [eventPopoverOpen, setEventPopoverOpen] = useState(false);
  const debouncedSearchText = useDebounce(searchText, 500);

  const queryArg = useMemo(
    () => ({ period, eventId: selectedEventId }),
    [period, selectedEventId]
  );

  const {
    data: eventData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetEventAnalyticsQuery(queryArg);

  const { data: searchEventsData, isLoading: isSearchLoading } =
    useGetEventsQuery(
      debouncedSearchText
        ? `limit=20&page=1&keywords=${encodeURIComponent(debouncedSearchText)}&sortBy=createdAt:desc`
        : undefined,
      { skip: !debouncedSearchText }
    );

  // Search results mapped to the local selector option shape.
  // Guarded by debouncedSearchText so stale RTK Query data is ignored when cleared.
  const searchOptions = useMemo(
    () =>
      debouncedSearchText
        ? (searchEventsData?.results ?? [])
            .filter((event) => !event.isExternalEvent)
            .map((event) => ({
              eventId: event.id,
              title: event.title,
              organizerName: event.organizer?.name ?? "Unknown organizer",
            }))
        : [],
    [searchEventsData?.results, debouncedSearchText]
  );

  // Latest options from analytics (latest 5 non-deleted events)
  const latestOptions = useMemo(
    () => eventData?.eventOptions ?? [],
    [eventData?.eventOptions]
  );

  // Merge and deduplicate latest options and search results by event ID
  const mergedOptions = useMemo(() => {
    const seen = new Set<string>();
    const merged: Array<{
      eventId: string;
      title: string;
      organizerName: string;
    }> = [];

    for (const option of latestOptions) {
      if (!seen.has(option.eventId)) {
        seen.add(option.eventId);
        merged.push(option);
      }
    }

    for (const option of searchOptions) {
      if (!seen.has(option.eventId)) {
        seen.add(option.eventId);
        merged.push(option);
      }
    }

    return merged;
  }, [latestOptions, searchOptions]);

  // Selected event: prefer locally retained metadata; fall back to merged options
  const selectedEvent = selectedEventMeta
    ? { eventId: selectedEventId, ...selectedEventMeta }
    : selectedEventId
    ? mergedOptions.find((option) => option.eventId === selectedEventId)
    : undefined;

  const revenueScope = selectedEvent
    ? `Paid revenue for ${selectedEvent.title}`
    : "Paid revenue across all events";

  const topRevenueEvents: EventAnalyticsEventItem[] =
    eventData?.topRevenueEvents ?? [];

const chartData: ChartData<"doughnut"> = {
  labels: topRevenueEvents.map((item) => item.title),
  datasets: [
    {
      data: topRevenueEvents.map((item) => item.revenue),
      backgroundColor: topRevenueEvents.map(
        (_, index) => CHART_COLORS[index % CHART_COLORS.length]
      ),
      borderWidth: 0,
    },
  ],
};

const chartOptions: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "60%",
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ${formatCurrency(context.parsed)}`,
        },
      },
    },
  };

  const renderRevenueByStatus = () => {
    const items = eventData?.revenueByStatus ?? [];
    if (items.length === 0) {
      return (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No revenue data available
        </p>
      );
    }
    return items.map((item) => (
      <div
        key={item.status}
        className="flex justify-between items-center p-3 border rounded"
      >
        <span className="font-medium">{formatStatus(item.status)}</span>
        <div className="text-right">
          <div className="font-bold">{item.count} bookings</div>
          <div className="text-sm text-muted-foreground">
            {formatCurrency(item.totalRevenue)}
          </div>
        </div>
      </div>
    ));
  };

  const renderPaymentMethods = () => {
    const items = eventData?.paymentMethods ?? [];
    if (items.length === 0) {
      return (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No payment method data available
        </p>
      );
    }
    return items.map((item) => (
      <div
        key={item.method}
        className="flex justify-between items-center p-3 border rounded"
      >
        <span className="font-medium">{formatStatus(item.method)}</span>
        <div className="font-bold">{item.count} bookings</div>
      </div>
    ));
  };

  const renderLatestEvents = () => {
    const items = eventData?.latestEvents ?? [];
    if (items.length === 0) {
      return (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No recent events found
        </p>
      );
    }

    return (
      <>
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Organizer</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Paid Bookings</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={item.eventId}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">
                    {item.title || "Untitled event"}
                  </TableCell>
                  <TableCell>{item.organizerName || "—"}</TableCell>
                  <TableCell>{formatDate(item.createdAt)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{formatStatus(item.status)}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.paidBookings}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(item.revenue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="space-y-3 md:hidden">
          {items.map((item, index) => (
            <Card key={item.eventId}>
              <CardContent className="pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">
                    #{index + 1} {item.title || "Untitled event"}
                  </span>
                  <Badge variant="secondary">{formatStatus(item.status)}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.organizerName || "—"} · {formatDate(item.createdAt)}
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Paid bookings</span>
                  <span className="font-bold">{item.paidBookings}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Revenue</span>
                  <span className="font-bold">{formatCurrency(item.revenue)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </>
    );
  };

  const topRevenueEvent = topRevenueEvents[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:items-center sm:justify-between sm:flex-row">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Overview</h1>
          <p className="text-muted-foreground">
            Event analytics and booking insights
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select
            value={period}
            onValueChange={(value) => setPeriod(value as EventAnalyticsPeriod)}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              {PERIOD_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Popover
            open={eventPopoverOpen}
            onOpenChange={(open) => {
              setEventPopoverOpen(open);
              if (!open) setSearchText("");
            }}
          >
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full sm:w-[240px] justify-between"
                disabled={isFetching}
                aria-label="Filter by event"
              >
                <span className="truncate">
                  {selectedEvent?.title || "Filter by event"}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 opacity-50 ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[280px] p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Search event..."
                  value={searchText}
                  onValueChange={setSearchText}
                />
                <CommandList>
                  <CommandEmpty>No event found.</CommandEmpty>

                  <CommandGroup>
                    <CommandItem
                      value={ALL_EVENTS_VALUE}
                      onSelect={() => {
                        setSelectedEventId(undefined);
                        setSelectedEventMeta(undefined);
                        setSearchText("");
                        setEventPopoverOpen(false);
                      }}
                    >
                      <CheckIcon
                        className={cn(
                          "mr-2 h-4 w-4",
                          !selectedEventId ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <span className="font-medium">All events</span>
                    </CommandItem>
                  </CommandGroup>

                  <CommandSeparator />

                  {!searchText && (
                    <CommandGroup heading="Latest events">
                      {latestOptions.length === 0 ? (
                        <CommandItem disabled>No recent events found</CommandItem>
                      ) : (
                        latestOptions.map((option) => (
                          <CommandItem
                            key={option.eventId}
                            value={option.eventId}
                            onSelect={() => {
                              setSelectedEventId(option.eventId);
                              setSelectedEventMeta({
                                title: option.title,
                                organizerName: option.organizerName,
                              });
                              setSearchText("");
                              setEventPopoverOpen(false);
                            }}
                          >
                            <CheckIcon
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedEventId === option.eventId
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div className="flex flex-col flex-1 truncate">
                              <span className="truncate">
                                {option.title || "Untitled event"}
                              </span>
                              <span className="text-xs text-muted-foreground truncate">
                                {option.organizerName}
                              </span>
                            </div>
                          </CommandItem>
                        ))
                      )}
                    </CommandGroup>
                  )}

                  {searchText && (
                    <>
                      <CommandSeparator />
                      <CommandGroup heading="Search results">
                        {isSearchLoading ||
                        searchText !== debouncedSearchText ? (
                          <CommandItem disabled className="justify-center">
                            <Spinner className="size-4" />
                          </CommandItem>
                        ) : searchOptions.length === 0 ? (
                          <CommandItem disabled>
                            <span className="text-sm text-muted-foreground">
                              No events match your search
                            </span>
                          </CommandItem>
                        ) : (
                          searchOptions.map((option) => (
                            <CommandItem
                              key={option.eventId}
                              value={option.eventId}
                              onSelect={() => {
                                setSelectedEventId(option.eventId);
                                setSelectedEventMeta({
                                  title: option.title,
                                  organizerName: option.organizerName,
                                });
                                setSearchText("");
                                setEventPopoverOpen(false);
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedEventId === option.eventId
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              <div className="flex flex-col flex-1 truncate">
                                <span className="truncate">
                                  {option.title || "Untitled event"}
                                </span>
                                <span className="text-xs text-muted-foreground truncate">
                                  {option.organizerName}
                                </span>
                              </div>
                            </CommandItem>
                          ))
                        )}
                      </CommandGroup>
                    </>
                  )}

                  {selectedEventId && (
                    <>
                      <CommandSeparator />
                      <CommandGroup>
                        <CommandItem
                          onSelect={() => {
                            setSelectedEventId(undefined);
                            setSelectedEventMeta(undefined);
                            setSearchText("");
                            setEventPopoverOpen(false);
                          }}
                        >
                          <X className="mr-2 h-4 w-4" />
                          Clear selection
                        </CommandItem>
                      </CommandGroup>
                    </>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh data"
          >
            <RefreshCw className={isFetching ? "animate-spin" : ""} />
          </Button>
        </div>
      </div>

      {isError && (
        <div className="flex items-start gap-3 rounded-md bg-destructive/10 p-4 text-destructive">
          <DollarSign className="h-5 w-5" />
          <div className="space-y-1">
            <p className="font-medium">Unable to load event analytics</p>
            <p className="text-sm">{getErrorMessage(error)}</p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <SkeletonStatCard />
            <SkeletonStatCard />
            <SkeletonStatCard />
            <SkeletonStatCard />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <SkeletonListCard />
            <Card className="col-span-4">
              <CardHeader>
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-56" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <Skeleton className="h-28 w-28 rounded-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Bookings
                </CardTitle>
                <CalendarCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {eventData?.totalBookings ?? 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  All bookings in the selected period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Revenue
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(eventData?.totalRevenue)}
                </div>
                <p className="text-xs text-muted-foreground">{revenueScope}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Paid Bookings
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {eventData?.paidBookings ?? 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  Paid bookings in the selected period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Top Revenue Event
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold truncate">
                  {topRevenueEvent?.title || "N/A"}
                </div>
                <p className="text-xs text-muted-foreground">
                  {topRevenueEvent
                    ? formatCurrency(topRevenueEvent.revenue)
                    : "No revenue"}
                </p>
              </CardContent>
            </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Revenue by Status</CardTitle>
                <CardDescription>
                  {selectedEvent
                    ? `Paid revenue for ${selectedEvent.title}`
                    : "Paid revenue across all events"}
                </CardDescription>
              </CardHeader>
              <CardContent>{renderRevenueByStatus()}</CardContent>
            </Card>

            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Top Revenue Events</CardTitle>
                <CardDescription>
                  Paid revenue in the selected period
                </CardDescription>
              </CardHeader>
              <CardContent>
                {topRevenueEvents.length === 0 ? (
                  <div className="flex h-52 items-center justify-center">
                    <p className="text-sm text-muted-foreground">
                      No revenue for the selected period
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                    <div className="relative mx-auto aspect-square h-48 w-full max-w-[180px] sm:max-w-none sm:h-52">
                      <Doughnut
                        role="img"
                        aria-label="Revenue by event"
                        data={chartData}
                        options={chartOptions}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-center sm:text-left">
                        <p className="text-2xl font-bold">
                          {formatCurrency(
                            topRevenueEvents.reduce(
                              (sum, item) => sum + item.revenue,
                              0
                            )
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Total paid revenue
                        </p>
                      </div>
                      <ul
                        aria-label="Revenue by event"
                        className="mt-4 space-y-1 text-sm"
                      >
                        {topRevenueEvents.map((item, index) => (
                          <li
                            key={item.eventId}
                            className="flex items-center justify-between"
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="block h-3 w-3 rounded-xs"
                                style={{
                                  backgroundColor:
                                    CHART_COLORS[index % CHART_COLORS.length],
                                }}
                              />
                              {item.title || "Untitled event"}
                            </span>
                            <span>{formatCurrency(item.revenue)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>
                  Booking payment methods in the selected period
                </CardDescription>
              </CardHeader>
              <CardContent>{renderPaymentMethods()}</CardContent>
            </Card>

            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Latest 5 Events</CardTitle>
                <CardDescription>
                  Most recently created events, sorted by creation date
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderLatestEvents()}
                <div className="mt-4 flex justify-end">
                  <Button variant="outline" asChild>
                    <Link href="/events">View All</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventOverviewDashboard;
