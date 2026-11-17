"use client";

import Link from "next/link";
import type { ChartData, ChartOptions } from "chart.js";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  FileText,
  Plane,
  Users,
  WalletCards,
} from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Skeleton } from "@workspace/ui/components/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";

import type {
  AnalyticsData,
  AnalyticsPaymentStatusItem,
  AnalyticsRecentItem,
  ConsultAnalyticsData,
  EventAnalyticsData,
  TaxationAnalyticsData,
  TravelAnalyticsData,
} from "@/store/api/analytics-api";

import { BarChart } from "./charts/bar-chart";
import { ChartCard } from "./charts/chart-card";
import { DoughnutChart } from "./charts/doughnut-chart";
import { LineChart } from "./charts/line-chart";
import {
  baseTooltip,
  formatCurrency,
  formatDay,
  formatStatus,
  MODULE_COLORS,
  MODULE_LABELS,
  percentChange,
  STATUS_COLORS,
} from "./charts/chart-config";

type DashboardOverviewProps = {
  isLoading: boolean;
  data?: AnalyticsData;
  eventData?: EventAnalyticsData;
  travelData?: TravelAnalyticsData;
  consultData?: ConsultAnalyticsData;
  taxationData?: TaxationAnalyticsData;
};

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const mergeStatusGroups = (
  ...groups: Array<Array<{ _id: string; count: number }>>
): AnalyticsPaymentStatusItem[] => {
  const totals = new Map<string, number>();
  groups.forEach((group) =>
    group.forEach((item) =>
      totals.set(item._id, (totals.get(item._id) ?? 0) + item.count)
    )
  );
  return Array.from(totals, ([status, count]) => ({ status, count })).sort(
    (a, b) => b.count - a.count
  );
};

const pendingCount = (statuses: AnalyticsPaymentStatusItem[]) =>
  statuses.find((item) => item.status === "PENDING")?.count ?? 0;

function MetricCard({
  title,
  value,
  caption,
  icon: Icon,
  tone,
  delta,
}: {
  title: string;
  value: string;
  caption: string;
  icon: typeof CalendarDays;
  tone: string;
  delta?: number | null;
}) {
  return (
    <Card className="min-h-[132px]">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <span className={`flex size-9 items-center justify-center rounded-lg ${tone}`}>
            <Icon className="size-4" />
          </span>
          {delta !== undefined && delta !== null ? (
            <span
              className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${
                delta >= 0 ? "text-emerald-600" : "text-rose-500"
              }`}
            >
              {delta >= 0 ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {Math.abs(delta).toFixed(1)}%
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-xs font-medium text-muted-foreground">{title}</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight">{value}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">{caption}</p>
      </CardContent>
    </Card>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} className="h-[132px] rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Skeleton className="h-[340px] rounded-xl" />
        <Skeleton className="h-[340px] rounded-xl" />
      </div>
      <Skeleton className="h-[340px] rounded-xl" />
      <div className="grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-[340px] rounded-xl" />
        <Skeleton className="h-[340px] rounded-xl" />
      </div>
    </div>
  );
}

export function DashboardOverview({
  isLoading,
  data,
  eventData,
  travelData,
  consultData,
  taxationData,
}: DashboardOverviewProps) {
  if (isLoading) return <DashboardSkeleton />;

  const totals = data?.totals;
  const totalBookings = sum(Object.values(totals ?? {}));
  const revenue = data?.revenue;
  const totalRevenue =
    revenue?.total ??
    (revenue?.events ?? 0) +
      (revenue?.travel ?? 0) +
      (revenue?.consult ?? 0) +
      (revenue?.taxation ?? 0);

  const paid = {
    events: data?.paid?.events ?? eventData?.paidBookings ?? 0,
    travel:
      data?.paid?.travel ??
      (travelData?.flightPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0) +
        (travelData?.packagePaymentStatus.find((item) => item._id === "PAID")?.count ?? 0),
    consult:
      data?.paid?.consult ??
      (consultData?.appointmentPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0) +
        (consultData?.instructorPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0),
    taxation:
      data?.paid?.taxation ??
      (taxationData?.taxExpertPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0) +
        (taxationData?.taxFilingPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0),
  };
  const paidBookings = sum(Object.values(paid));
  const conversion = totalBookings > 0 ? Math.round((paidBookings / totalBookings) * 100) : 0;

  const paymentStatus = data?.paymentStatus ?? {
    events: (eventData?.revenueByStatus ?? []).map((item) => ({
      status: item.status,
      count: item.count,
    })),
    travel: mergeStatusGroups(
      travelData?.flightPaymentStatus ?? [],
      travelData?.packagePaymentStatus ?? []
    ),
    consult: mergeStatusGroups(
      consultData?.appointmentPaymentStatus ?? [],
      consultData?.instructorPaymentStatus ?? []
    ),
    taxation: mergeStatusGroups(
      taxationData?.taxExpertPaymentStatus ?? [],
      taxationData?.taxFilingPaymentStatus ?? []
    ),
  };

  const pending = {
    events: pendingCount(paymentStatus.events),
    travel: pendingCount(paymentStatus.travel),
    consult: pendingCount(paymentStatus.consult),
    taxation: pendingCount(paymentStatus.taxation),
  };
  const needsAttention = sum(Object.values(pending));

  const previousTotals = data?.previous?.totals;
  const previousBookings = previousTotals ? sum(Object.values(previousTotals)) : undefined;
  const bookingsDelta = percentChange(totalBookings, previousBookings);
  const revenueDelta = percentChange(totalRevenue, data?.previous?.revenue?.total);

  const bookingsByModuleLabels = [
    "Events",
    "Flights",
    "Packages",
    "Appointments",
    "Instructors",
    "Tax experts",
    "Tax filings",
  ];
  const bookingsByModuleData = [
    totals?.events ?? 0,
    totals?.flights ?? 0,
    totals?.packages ?? 0,
    totals?.appointments ?? 0,
    totals?.instructors ?? 0,
    totals?.taxExperts ?? 0,
    totals?.taxFilings ?? 0,
  ];
  const bookingsChartData: ChartData<"bar"> = {
    labels: bookingsByModuleLabels,
    datasets: [
      {
        label: "Bookings",
        data: bookingsByModuleData,
        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#34d399",
          "#8b5cf6",
          "#a78bfa",
          "#f97316",
          "#fb923c",
        ],
        borderRadius: 6,
        maxBarThickness: 42,
      },
    ],
  };

  const revenueChartData: ChartData<"doughnut"> = {
    labels: [
      MODULE_LABELS.events,
      MODULE_LABELS.travel,
      MODULE_LABELS.consult,
      MODULE_LABELS.taxation,
    ],
    datasets: [
      {
        data: [
          revenue?.events ?? 0,
          revenue?.travel ?? 0,
          revenue?.consult ?? 0,
          revenue?.taxation ?? 0,
        ],
        backgroundColor: [
          MODULE_COLORS.events,
          MODULE_COLORS.travel,
          MODULE_COLORS.consult,
          MODULE_COLORS.taxation,
        ],
        borderWidth: 0,
      },
    ],
  };

  const revenueChartOptions: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: {
        ...baseTooltip,
        callbacks: {
          label: (context) =>
            `${context.label}: ${formatCurrency(Number(context.parsed))}`,
        },
      },
    },
  };

  const moduleTotals = [
    { key: "events" as const, label: "Events", value: revenue?.events ?? 0, color: MODULE_COLORS.events },
    { key: "travel" as const, label: "Travel", value: revenue?.travel ?? 0, color: MODULE_COLORS.travel },
    { key: "consult" as const, label: "Consult", value: revenue?.consult ?? 0, color: MODULE_COLORS.consult },
    { key: "taxation" as const, label: "Taxation", value: revenue?.taxation ?? 0, color: MODULE_COLORS.taxation },
  ];

  const trendRows = data?.bookingsByDay?.length
    ? data.bookingsByDay
    : (eventData?.bookingsByDay ?? []).map((item) => ({
        date: item.date,
        events: item.count,
        travel: 0,
        consult: 0,
        taxation: 0,
      }));
  const trendChartData: ChartData<"line"> = {
    labels: trendRows.map((item) => formatDay(item.date)),
    datasets: [
      {
        label: "Events",
        data: trendRows.map((item) => item.events),
        borderColor: MODULE_COLORS.events,
        backgroundColor: MODULE_COLORS.events,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Travel",
        data: trendRows.map((item) => item.travel),
        borderColor: MODULE_COLORS.travel,
        backgroundColor: MODULE_COLORS.travel,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Consult",
        data: trendRows.map((item) => item.consult),
        borderColor: MODULE_COLORS.consult,
        backgroundColor: MODULE_COLORS.consult,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Taxation",
        data: trendRows.map((item) => item.taxation),
        borderColor: MODULE_COLORS.taxation,
        backgroundColor: MODULE_COLORS.taxation,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const statusOrder = ["PAID", "PENDING", "FAILED", "REFUNDED", "NOT_REQUIRED", "UNKNOWN"];
  const statusLabels = statusOrder.filter((status) =>
    ["events", "travel", "consult", "taxation"].some((key) =>
      paymentStatus[key as keyof typeof paymentStatus].some((item) => item.status === status)
    )
  );
  const statusChartData: ChartData<"bar"> = {
    labels: ["Events", "Travel", "Consult", "Taxation"],
    datasets: statusLabels.map((status) => ({
      label: formatStatus(status),
      data: [
        paymentStatus.events.find((item) => item.status === status)?.count ?? 0,
        paymentStatus.travel.find((item) => item.status === status)?.count ?? 0,
        paymentStatus.consult.find((item) => item.status === status)?.count ?? 0,
        paymentStatus.taxation.find((item) => item.status === status)?.count ?? 0,
      ],
      backgroundColor: STATUS_COLORS[status] ?? "#cbd5e1",
      borderRadius: 4,
      maxBarThickness: 48,
    })),
  };
  const statusChartOptions: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { usePointStyle: true, boxWidth: 8, boxHeight: 8, padding: 14 },
      },
      tooltip: baseTooltip,
    },
    scales: {
      x: { stacked: true, grid: { display: false } },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        ticks: { precision: 0 },
      },
    },
  };

  const moduleRows = [
    {
      key: "events",
      label: "Events",
      bookings: totals?.events ?? 0,
      revenue: revenue?.events ?? 0,
      paid: paid.events,
      href: "/events/overview",
      color: MODULE_COLORS.events,
    },
    {
      key: "travel",
      label: "Travel",
      bookings: (totals?.flights ?? 0) + (totals?.packages ?? 0),
      revenue: revenue?.travel ?? 0,
      paid: paid.travel,
      href: "/travel-flight-bookings",
      color: MODULE_COLORS.travel,
    },
    {
      key: "consult",
      label: "Consult",
      bookings: (totals?.appointments ?? 0) + (totals?.instructors ?? 0),
      revenue: revenue?.consult ?? 0,
      paid: paid.consult,
      href: "/consult-appointment-bookings",
      color: MODULE_COLORS.consult,
    },
    {
      key: "taxation",
      label: "Taxation",
      bookings: (totals?.taxExperts ?? 0) + (totals?.taxFilings ?? 0),
      revenue: revenue?.taxation ?? 0,
      paid: paid.taxation,
      href: "/tax-filings",
      color: MODULE_COLORS.taxation,
    },
  ];

  const attentionItems = [
    {
      label: "Pending event bookings",
      description: "Awaiting payment or confirmation",
      count: pending.events,
      href: "/event-bookings",
      icon: CalendarDays,
      tone: "bg-blue-50 text-blue-600",
    },
    {
      label: "Pending travel bookings",
      description: "Flights and packages awaiting payment",
      count: pending.travel,
      href: "/travel-flight-bookings",
      icon: Plane,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pending consult bookings",
      description: "Appointments and instructors awaiting payment",
      count: pending.consult,
      href: "/consult-appointment-bookings",
      icon: Users,
      tone: "bg-violet-50 text-violet-600",
    },
    {
      label: "Pending taxation records",
      description: "Expert bookings and filings awaiting payment",
      count: pending.taxation,
      href: "/tax-filings",
      icon: FileText,
      tone: "bg-orange-50 text-orange-600",
    },
  ];

  const recentFallback: AnalyticsRecentItem[] = [
    ...(data?.recentActivity.eventBookings ?? []).map((item, index) => ({
      id: `event-${index}`,
      type: "EVENT" as const,
      title: "Event booking",
      referenceNumber: item.referenceNumber,
      customerName: item.customer?.name ?? "Customer",
      amount: item.totalAmount,
      createdAt: "",
    })),
    ...(data?.recentActivity.travelBookings ?? []).map((item, index) => ({
      id: `travel-${index}`,
      type: "TRAVEL" as const,
      title: "Flight booking",
      referenceNumber: item.referenceNumber,
      customerName: `${item.firstName} ${item.lastName}`,
      amount: item.payment?.amount ?? 0,
      createdAt: "",
    })),
  ];
  const recentItems = data?.recentActivity.items?.length
    ? data.recentActivity.items
    : recentFallback;
  const recentIcons = {
    EVENT: CalendarDays,
    TRAVEL: Plane,
    CONSULT: Users,
    TAXATION: FileText,
  };
  const recentTones = {
    EVENT: "bg-blue-50 text-blue-600",
    TRAVEL: "bg-emerald-50 text-emerald-600",
    CONSULT: "bg-violet-50 text-violet-600",
    TAXATION: "bg-orange-50 text-orange-600",
  };

  const hasAnyData = totalBookings > 0 || totalRevenue > 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total bookings"
          value={String(totalBookings)}
          caption={bookingsDelta === null ? "Across all modules" : "vs previous period"}
          icon={CalendarDays}
          tone="bg-blue-50 text-blue-600"
          delta={bookingsDelta}
        />
        <MetricCard
          title="Paid revenue"
          value={formatCurrency(totalRevenue)}
          caption={revenueDelta === null ? "Collected across modules" : "vs previous period"}
          icon={WalletCards}
          tone="bg-orange-50 text-orange-600"
          delta={revenueDelta}
        />
        <MetricCard
          title="Paid bookings"
          value={String(paidBookings)}
          caption={`${conversion}% conversion in this period`}
          icon={CheckCircle2}
          tone="bg-violet-50 text-violet-600"
        />
        <MetricCard
          title="Needs attention"
          value={String(needsAttention)}
          caption="Pending records across modules"
          icon={AlertTriangle}
          tone="bg-rose-50 text-rose-600"
        />
      </div>

      {!hasAnyData ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <AlertTriangle className="size-8 text-muted-foreground" />
            <p className="font-medium">No analytics data for this period</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Try a wider date range, or refresh after new bookings are recorded.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
            <ChartCard
              title="Bookings by module"
              description="All booking records created in the selected period."
              isEmpty={totalBookings === 0}
            >
              <BarChart
                data={bookingsChartData}
                ariaLabel="Bookings by module"
                className="h-64"
              />
            </ChartCard>

            <ChartCard
              title="Revenue by module"
              description="Paid revenue only, grouped by business module."
              isEmpty={totalRevenue === 0}
            >
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="relative h-48 w-48 shrink-0">
                  <DoughnutChart
                    data={revenueChartData}
                    options={revenueChartOptions}
                    ariaLabel="Revenue by module"
                    className="h-full"
                  />
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      Total
                    </span>
                    <span className="max-w-[110px] text-center text-sm font-bold leading-tight">
                      {formatCurrency(totalRevenue)}
                    </span>
                  </div>
                </div>
                <ul className="w-full space-y-2">
                  {moduleTotals.map((item) => (
                    <li key={item.key} className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 font-medium">
                        {formatCurrency(item.value)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ChartCard>
          </div>

          <ChartCard
            title="Booking trend"
            description="Daily booking activity for each module."
            isEmpty={trendRows.length === 0}
          >
            <LineChart
              data={trendChartData}
              ariaLabel="Daily booking trend by module"
              className="h-72"
            />
          </ChartCard>

          <div className="grid gap-4 xl:grid-cols-2">
            <ChartCard
              title="Payment status"
              description="Booking payment states per module."
              isEmpty={statusLabels.length === 0}
            >
              <BarChart
                data={statusChartData}
                options={statusChartOptions}
                ariaLabel="Payment status by module"
                className="h-72"
              />
            </ChartCard>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">Needs attention</CardTitle>
                    <CardDescription className="mt-1 text-xs">
                      Pending records ready for follow-up.
                    </CardDescription>
                  </div>
                  <AlertTriangle className="size-4 text-amber-500" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="divide-y">
                  {attentionItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                      >
                        <item.icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <Badge variant={item.count > 0 ? "destructive" : "secondary"}>
                        {item.count}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <Card className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
                <div>
                  <CardTitle className="text-base">Module performance</CardTitle>
                  <CardDescription className="mt-1 text-xs">
                    Bookings, collected revenue and conversion by module.
                  </CardDescription>
                </div>
                <Link
                  href="/activity"
                  className="shrink-0 text-xs font-semibold text-blue-600 hover:underline"
                >
                  View activity
                </Link>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="overflow-x-auto">
                  <Table className="min-w-[560px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Module</TableHead>
                        <TableHead className="text-right">Bookings</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                        <TableHead className="text-right">Paid</TableHead>
                        <TableHead className="text-right">Conversion</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {moduleRows.map((row) => {
                        const rowConversion =
                          row.bookings > 0
                            ? Math.round((row.paid / row.bookings) * 100)
                            : 0;
                        return (
                          <TableRow key={row.key}>
                            <TableCell className="font-medium">
                              <span className="flex items-center gap-2">
                                <span
                                  className="size-2 rounded-full"
                                  style={{ backgroundColor: row.color }}
                                />
                                {row.label}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">{row.bookings}</TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(row.revenue)}
                            </TableCell>
                            <TableCell className="text-right">{row.paid}</TableCell>
                            <TableCell className="text-right">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-9 text-xs font-semibold text-emerald-600">
                                  {rowConversion}%
                                </span>
                                <span className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                                  <span
                                    className="block h-full rounded-full"
                                    style={{
                                      width: `${Math.min(100, rowConversion)}%`,
                                      backgroundColor: row.color,
                                    }}
                                  />
                                </span>
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
                <div>
                  <CardTitle className="text-base">Recent activity</CardTitle>
                  <CardDescription className="mt-1 text-xs">
                    Latest records across every module.
                  </CardDescription>
                </div>
                <Link
                  href="/activity"
                  className="shrink-0 text-xs font-semibold text-blue-600 hover:underline"
                >
                  View all
                </Link>
              </CardHeader>
              <CardContent className="pt-0">
                {recentItems.length === 0 ? (
                  <p className="py-16 text-center text-sm text-muted-foreground">
                    No recent activity for this period.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {recentItems.slice(0, 8).map((item) => {
                      const Icon = recentIcons[item.type] ?? CalendarDays;
                      return (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 border-b py-2.5 last:border-0 last:pb-0"
                        >
                          <span
                            className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                              recentTones[item.type] ?? "bg-blue-50 text-blue-600"
                            }`}
                          >
                            <Icon className="size-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{item.title}</p>
                            <p className="truncate text-xs text-muted-foreground">
                              {item.referenceNumber} · {item.customerName}
                              {item.createdAt
                                ? ` · ${new Date(item.createdAt).toLocaleDateString("en-AU")}`
                                : ""}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-semibold">
                            {formatCurrency(item.amount)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
