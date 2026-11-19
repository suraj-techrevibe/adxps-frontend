"use client";

import Link from "next/link";
import type { ChartData, ChartOptions } from "chart.js";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  DollarSign,
  FileText,
  Package,
  Plane,
  TrendingUp,
  Users,
  WalletCards,
} from "lucide-react";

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
  CHART_PALETTE,
  formatCurrency,
  formatDay,
  formatDayFromParts,
  formatStatus,
  STATUS_COLORS,
  toDayKey,
} from "./charts/chart-config";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const paymentBarData = (
  entries: Array<{ label: string; statuses: Array<{ _id: string; count: number }> }>
): ChartData<"bar"> => {
  const statuses = Array.from(
    new Set(entries.flatMap((entry) => entry.statuses.map((item) => item._id)))
  );
  return {
    labels: statuses.map(formatStatus),
    datasets: entries.map((entry, index) => ({
      label: entry.label,
      data: statuses.map(
        (status) =>
          entry.statuses.find((item) => item._id === status)?.count ?? 0
      ),
      backgroundColor: CHART_PALETTE[index % CHART_PALETTE.length],
      borderRadius: 4,
      maxBarThickness: 42,
    })),
  };
};

const horizontalBarOptions: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: "y",
  plugins: {
    legend: { display: false },
    tooltip: baseTooltip,
  },
  scales: {
    x: {
      beginAtZero: true,
      grid: { color: "rgba(148, 163, 184, 0.15)" },
      ticks: { precision: 0 },
    },
    y: { grid: { display: false } },
  },
};

const stackedBarOptions: ChartOptions<"bar"> = {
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

function StatCard({
  title,
  value,
  caption,
  icon: Icon,
}: {
  title: string;
  value: string;
  caption: string;
  icon: typeof CalendarCheck;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="truncate text-2xl font-bold">{value}</div>
        <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
      </CardContent>
    </Card>
  );
}

function LoadingGrid() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[0, 1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-[118px] rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-[340px] rounded-xl" />
        <Skeleton className="h-[340px] rounded-xl" />
      </div>
      <Skeleton className="h-[300px] rounded-xl" />
    </div>
  );
}

export function EventsAnalytics({
  data,
  isLoading,
}: {
  data?: EventAnalyticsData;
  isLoading: boolean;
}) {
  if (isLoading) return <LoadingGrid />;

  const topEvent = data?.topRevenueEvents?.[0];
  const statuses = data?.revenueByStatus ?? [];
  const trend = data?.bookingsByDay ?? [];
  const paymentMethods = data?.paymentMethods ?? [];

  const statusRevenue = statuses.reduce(
    (total, item) => total + item.totalRevenue,
    0
  );

  const trendData: ChartData<"line"> = {
    labels: trend.map((item) => formatDay(item.date)),
    datasets: [
      {
        label: "Bookings",
        data: trend.map((item) => item.count),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.12)",
        fill: true,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const statusChartData: ChartData<"doughnut"> = {
    labels: statuses.map((item) => formatStatus(item.status)),
    datasets: [
      {
        data: statuses.map((item) => item.totalRevenue),
        backgroundColor: statuses.map(
          (item) => STATUS_COLORS[item.status] ?? "#cbd5e1"
        ),
        borderWidth: 0,
      },
    ],
  };

  const methodChartData: ChartData<"bar"> = {
    labels: paymentMethods.map((item) => formatStatus(item.method)),
    datasets: [
      {
        label: "Bookings",
        data: paymentMethods.map((item) => item.count),
        backgroundColor: "#3b82f6",
        borderRadius: 4,
        maxBarThickness: 36,
      },
    ],
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total bookings"
          value={String(data?.totalBookings ?? 0)}
          caption="All event bookings in period"
          icon={CalendarCheck}
        />
        <StatCard
          title="Paid revenue"
          value={formatCurrency(data?.totalRevenue ?? 0)}
          caption="Collected from paid bookings"
          icon={DollarSign}
        />
        <StatCard
          title="Net revenue"
          value={formatCurrency(data?.netRevenue ?? 0)}
          caption="Sum with charges excluded"
          icon={WalletCards}
        />
        <StatCard
          title="Paid bookings"
          value={String(data?.paidBookings ?? 0)}
          caption="Completed payments"
          icon={CheckCircle2}
        />
        <StatCard
          title="Top revenue event"
          value={topEvent?.title || "—"}
          caption={topEvent ? formatCurrency(topEvent.revenue) : "No revenue data"}
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard
          title="Booking trend"
          description="Daily event bookings and the revenue they generated."
          isEmpty={trend.length === 0}
        >
          <LineChart data={trendData} ariaLabel="Event booking trend" className="h-72" />
        </ChartCard>

        <ChartCard
          title="Revenue by status"
          description="Paid revenue grouped by booking payment status."
          isEmpty={statusRevenue === 0}
          emptyMessage="No paid revenue for this period."
        >
          <div className="relative h-72">
            <DoughnutChart
              data={statusChartData}
              ariaLabel="Event revenue by status"
              className="h-full"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
              <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Paid revenue
              </span>
              <span className="text-lg font-bold">{formatCurrency(statusRevenue)}</span>
            </div>
          </div>
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="Payment methods"
          description="How customers paid for event bookings."
          isEmpty={paymentMethods.length === 0}
        >
          <BarChart
            data={methodChartData}
            options={horizontalBarOptions}
            ariaLabel="Event payment methods"
            className="h-64"
          />
        </ChartCard>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="text-base">Top revenue events</CardTitle>
                <CardDescription className="mt-1 text-xs">
                  Highest paid revenue in the selected period.
                </CardDescription>
              </div>
              <Link
                href="/events/overview"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
              >
                Overview <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {!data?.topRevenueEvents?.length ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No paid events in this period.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table className="min-w-[420px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead className="text-right">Paid</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.topRevenueEvents.slice(0, 6).map((event) => (
                      <TableRow key={event.eventId}>
                        <TableCell className="max-w-[220px] truncate font-medium">
                          {event.title || "Untitled event"}
                        </TableCell>
                        <TableCell className="text-right">
                          {event.paidBookings}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(event.revenue)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function TravelAnalytics({
  data,
  isLoading,
}: {
  data?: TravelAnalyticsData;
  isLoading: boolean;
}) {
  if (isLoading) return <LoadingGrid />;

  const flightBookings = data?.flightBookings ?? [];
  const packageBookings = data?.packageBookings ?? [];
  const flightCount = sum(flightBookings.map((item) => item.count));
  const packageCount = sum(packageBookings.map((item) => item.count));
  const flightRevenue = sum(flightBookings.map((item) => item.revenue));
  const packageRevenue = sum(packageBookings.map((item) => item.revenue));

  const flightChartData: ChartData<"bar"> = {
    labels: flightBookings.map((item) => formatStatus(item._id)),
    datasets: [
      {
        label: "Revenue",
        data: flightBookings.map((item) => item.revenue),
        backgroundColor: "#10b981",
        borderRadius: 4,
        maxBarThickness: 36,
      },
    ],
  };

  const packageChartData: ChartData<"bar"> = {
    labels: packageBookings.map((item) => formatStatus(item._id)),
    datasets: [
      {
        label: "Revenue",
        data: packageBookings.map((item) => item.revenue),
        backgroundColor: "#8b5cf6",
        borderRadius: 4,
        maxBarThickness: 36,
      },
    ],
  };

  const paymentData = paymentBarData([
    { label: "Flights", statuses: data?.flightPaymentStatus ?? [] },
    { label: "Packages", statuses: data?.packagePaymentStatus ?? [] },
  ]);

  const dayMap = new Map<
    string,
    { date: string; label: string; flights: number; packages: number }
  >();
  (data?.travelBookingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        flights: 0,
        packages: 0,
      };
    entry.flights += row.flightCount ?? 0;
    dayMap.set(key, entry);
  });
  (data?.packageBookingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        flights: 0,
        packages: 0,
      };
    entry.packages += row.packageCount ?? 0;
    dayMap.set(key, entry);
  });
  const dailyRows = Array.from(dayMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  const trendData: ChartData<"line"> = {
    labels: dailyRows.map((row) => row.label),
    datasets: [
      {
        label: "Flights",
        data: dailyRows.map((row) => row.flights),
        borderColor: "#10b981",
        backgroundColor: "#10b981",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Packages",
        data: dailyRows.map((row) => row.packages),
        borderColor: "#8b5cf6",
        backgroundColor: "#8b5cf6",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Flight bookings"
          value={String(flightCount)}
          caption="All flight bookings in period"
          icon={Plane}
        />
        <StatCard
          title="Package bookings"
          value={String(packageCount)}
          caption="All package bookings in period"
          icon={Package}
        />
        <StatCard
          title="Flight revenue"
          value={formatCurrency(flightRevenue)}
          caption="Paid flight revenue"
          icon={DollarSign}
        />
        <StatCard
          title="Package revenue"
          value={formatCurrency(packageRevenue)}
          caption="Paid package revenue"
          icon={DollarSign}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="Flight revenue by type"
          description="Collected revenue split by domestic and international flights."
          isEmpty={flightBookings.length === 0}
        >
          <BarChart
            data={flightChartData}
            options={horizontalBarOptions}
            ariaLabel="Flight revenue by type"
            className="h-64"
          />
        </ChartCard>

        <ChartCard
          title="Package revenue by destination"
          description="Top destinations by paid package revenue."
          isEmpty={packageBookings.length === 0}
        >
          <BarChart
            data={packageChartData}
            options={horizontalBarOptions}
            ariaLabel="Package revenue by destination"
            className="h-64"
          />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <ChartCard
          title="Payment status"
          description="Flights and packages by payment state."
          isEmpty={paymentData.labels?.length === 0}
        >
          <BarChart
            data={paymentData}
            options={stackedBarOptions}
            ariaLabel="Travel payment status"
            className="h-72"
          />
        </ChartCard>

        <ChartCard
          title="Daily bookings"
          description="Flight and package bookings created each day."
          isEmpty={dailyRows.length === 0}
        >
          <LineChart
            data={trendData}
            ariaLabel="Daily travel bookings"
            className="h-72"
          />
        </ChartCard>
      </div>
    </div>
  );
}

export function ConsultAnalytics({
  data,
  isLoading,
}: {
  data?: ConsultAnalyticsData;
  isLoading: boolean;
}) {
  if (isLoading) return <LoadingGrid />;

  const appointmentBookings = data?.appointmentBookings ?? [];
  const instructorBookings = data?.instructorBookings ?? [];
  const appointmentCount = sum(
    appointmentBookings.map((item) => item.count)
  );
  const instructorCount = sum(instructorBookings.map((item) => item.count));

  const serviceLabels = Array.from(
    new Set([
      ...(data?.appointmentServices ?? []).map((item) => item._id),
      ...(data?.instructorServices ?? []).map((item) => item._id),
    ])
  );
  const serviceChartData: ChartData<"bar"> = {
    labels: serviceLabels.map((label) => formatStatus(label)),
    datasets: [
      {
        label: "Appointments",
        data: serviceLabels.map(
          (label) =>
            data?.appointmentServices?.find((item) => item._id === label)?.count ?? 0
        ),
        backgroundColor: "#8b5cf6",
        borderRadius: 4,
        maxBarThickness: 32,
      },
      {
        label: "Instructors",
        data: serviceLabels.map(
          (label) =>
            data?.instructorServices?.find((item) => item._id === label)?.count ?? 0
        ),
        backgroundColor: "#ec4899",
        borderRadius: 4,
        maxBarThickness: 32,
      },
    ],
  };

  const paymentData = paymentBarData([
    { label: "Appointments", statuses: data?.appointmentPaymentStatus ?? [] },
    { label: "Instructors", statuses: data?.instructorPaymentStatus ?? [] },
  ]);

  const dayMap = new Map<
    string,
    { date: string; label: string; appointments: number; instructors: number }
  >();
  (data?.appointmentBookingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        appointments: 0,
        instructors: 0,
      };
    entry.appointments += row.appointmentCount ?? 0;
    dayMap.set(key, entry);
  });
  (data?.instructorBookingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        appointments: 0,
        instructors: 0,
      };
    entry.instructors += row.instructorCount ?? 0;
    dayMap.set(key, entry);
  });
  const dailyRows = Array.from(dayMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  const trendData: ChartData<"line"> = {
    labels: dailyRows.map((row) => row.label),
    datasets: [
      {
        label: "Appointments",
        data: dailyRows.map((row) => row.appointments),
        borderColor: "#8b5cf6",
        backgroundColor: "#8b5cf6",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Instructors",
        data: dailyRows.map((row) => row.instructors),
        borderColor: "#ec4899",
        backgroundColor: "#ec4899",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const paidAppointments =
    data?.appointmentPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0;
  const paidInstructors =
    data?.instructorPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Appointment bookings"
          value={String(appointmentCount)}
          caption="Consult appointments in period"
          icon={CalendarCheck}
        />
        <StatCard
          title="Instructor bookings"
          value={String(instructorCount)}
          caption="Instructor sessions in period"
          icon={Users}
        />
        <StatCard
          title="Paid appointments"
          value={String(paidAppointments)}
          caption="Completed appointment payments"
          icon={CheckCircle2}
        />
        <StatCard
          title="Paid instructors"
          value={String(paidInstructors)}
          caption="Completed instructor payments"
          icon={CheckCircle2}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard
          title="Service demand"
          description="Appointments and instructor sessions by service."
          isEmpty={serviceLabels.length === 0}
        >
          <BarChart
            data={serviceChartData}
            ariaLabel="Consult service demand"
            className="h-72"
          />
        </ChartCard>

        <ChartCard
          title="Payment status"
          description="Appointments and instructors by payment state."
          isEmpty={paymentData.labels?.length === 0}
        >
          <BarChart
            data={paymentData}
            options={stackedBarOptions}
            ariaLabel="Consult payment status"
            className="h-72"
          />
        </ChartCard>
      </div>

      <ChartCard
        title="Daily bookings"
        description="Appointment and instructor bookings created each day."
        isEmpty={dailyRows.length === 0}
      >
        <LineChart
          data={trendData}
          ariaLabel="Daily consult bookings"
          className="h-64"
        />
      </ChartCard>
    </div>
  );
}

export function TaxationAnalytics({
  data,
  isLoading,
}: {
  data?: TaxationAnalyticsData;
  isLoading: boolean;
}) {
  if (isLoading) return <LoadingGrid />;

  const taxExpertBookings = data?.taxExpertBookings ?? [];
  const taxFilings = data?.taxFilings ?? [];
  const expertCount = sum(taxExpertBookings.map((item) => item.count));
  const filingCount = sum(taxFilings.map((item) => item.count));
  const completedExperts =
    taxExpertBookings.find((item) => item._id === "COMPLETED")?.count ?? 0;
  const submittedFilings =
    taxFilings.find((item) => item._id === "SUBMITTED")?.count ?? 0;

  const expertChartData: ChartData<"bar"> = {
    labels: taxExpertBookings.map((item) => formatStatus(item._id)),
    datasets: [
      {
        label: "Bookings",
        data: taxExpertBookings.map((item) => item.count),
        backgroundColor: "#f97316",
        borderRadius: 4,
        maxBarThickness: 36,
      },
    ],
  };

  const filingChartData: ChartData<"bar"> = {
    labels: taxFilings.map((item) => formatStatus(item._id)),
    datasets: [
      {
        label: "Filings",
        data: taxFilings.map((item) => item.count),
        backgroundColor: "#6366f1",
        borderRadius: 4,
        maxBarThickness: 36,
      },
    ],
  };

  const paymentData = paymentBarData([
    { label: "Expert bookings", statuses: data?.taxExpertPaymentStatus ?? [] },
    { label: "Tax filings", statuses: data?.taxFilingPaymentStatus ?? [] },
  ]);

  const dayMap = new Map<
    string,
    { date: string; label: string; experts: number; filings: number }
  >();
  (data?.taxExpertBookingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        experts: 0,
        filings: 0,
      };
    entry.experts += row.taxExpertCount ?? 0;
    dayMap.set(key, entry);
  });
  (data?.taxFilingsByDay ?? []).forEach((row) => {
    if (!row._id) return;
    const key = toDayKey(row._id.year, row._id.month, row._id.day);
    const entry =
      dayMap.get(key) ?? {
        date: key,
        label: formatDayFromParts(row._id.year, row._id.month, row._id.day),
        experts: 0,
        filings: 0,
      };
    entry.filings += row.taxFilingCount ?? 0;
    dayMap.set(key, entry);
  });
  const dailyRows = Array.from(dayMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  const trendData: ChartData<"line"> = {
    labels: dailyRows.map((row) => row.label),
    datasets: [
      {
        label: "Expert bookings",
        data: dailyRows.map((row) => row.experts),
        borderColor: "#f97316",
        backgroundColor: "#f97316",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
      {
        label: "Tax filings",
        data: dailyRows.map((row) => row.filings),
        borderColor: "#6366f1",
        backgroundColor: "#6366f1",
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Expert bookings"
          value={String(expertCount)}
          caption="Tax expert bookings in period"
          icon={FileText}
        />
        <StatCard
          title="Tax filings"
          value={String(filingCount)}
          caption="Filings created in period"
          icon={FileText}
        />
        <StatCard
          title="Completed experts"
          value={String(completedExperts)}
          caption="Completed expert bookings"
          icon={CheckCircle2}
        />
        <StatCard
          title="Submitted filings"
          value={String(submittedFilings)}
          caption="Filings submitted to ATO"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="Expert booking workflow"
          description="Tax expert bookings by workflow status."
          isEmpty={taxExpertBookings.length === 0}
        >
          <BarChart
            data={expertChartData}
            options={horizontalBarOptions}
            ariaLabel="Tax expert booking workflow"
            className="h-64"
          />
        </ChartCard>

        <ChartCard
          title="Filing status"
          description="Tax filings by current visa/filing status."
          isEmpty={taxFilings.length === 0}
        >
          <BarChart
            data={filingChartData}
            options={horizontalBarOptions}
            ariaLabel="Tax filing status"
            className="h-64"
          />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <ChartCard
          title="Payment status"
          description="Expert bookings and filings by payment state."
          isEmpty={paymentData.labels?.length === 0}
        >
          <BarChart
            data={paymentData}
            options={stackedBarOptions}
            ariaLabel="Taxation payment status"
            className="h-72"
          />
        </ChartCard>

        <ChartCard
          title="Daily activity"
          description="Expert bookings and tax filings created each day."
          isEmpty={dailyRows.length === 0}
        >
          <LineChart
            data={trendData}
            ariaLabel="Daily taxation activity"
            className="h-72"
          />
        </ChartCard>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tax-expert-bookings"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
        >
          View expert bookings <ArrowRight className="size-3.5" />
        </Link>
        <Link
          href="/tax-filings"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
        >
          View tax filings <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
