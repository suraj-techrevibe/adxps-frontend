"use client";

import { useState } from "react";
import { CalendarDays, RefreshCw } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";

import { useAppSelector } from "@/hooks/use-app-selector";
import {
  useGetConsultAnalyticsQuery,
  useGetDashboardAnalyticsQuery,
  useGetEventAnalyticsQuery,
  useGetTaxationAnalyticsQuery,
  useGetTravelAnalyticsQuery,
  type EventAnalyticsPeriod,
} from "@/store/api/analytics-api";

import { DashboardOverview } from "@/components/analytics/dashboard-overview";
import {
  ConsultAnalytics,
  EventsAnalytics,
  TaxationAnalytics,
  TravelAnalytics,
} from "@/components/analytics/module-analytics";

const PERIODS = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "1y", label: "Last 1 year" },
];

const TABS = [
  { value: "dashboard", label: "Dashboard" },
  { value: "events", label: "Events" },
  { value: "travel", label: "Travel" },
  { value: "consult", label: "Consult" },
  { value: "taxation", label: "Taxation" },
];

export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState("30d");
  const [activeTab, setActiveTab] = useState("dashboard");

  const {
    data: dashboardData,
    isLoading: dashboardLoading,
    isFetching: dashboardFetching,
    error: dashboardError,
    refetch: refetchDashboard,
  } = useGetDashboardAnalyticsQuery(period);
  const {
    data: eventData,
    isLoading: eventLoading,
    isFetching: eventFetching,
    error: eventError,
    refetch: refetchEvents,
  } = useGetEventAnalyticsQuery({ period: period as EventAnalyticsPeriod });
  const {
    data: travelData,
    isLoading: travelLoading,
    isFetching: travelFetching,
    error: travelError,
    refetch: refetchTravel,
  } = useGetTravelAnalyticsQuery(period);
  const {
    data: consultData,
    isLoading: consultLoading,
    isFetching: consultFetching,
    error: consultError,
    refetch: refetchConsult,
  } = useGetConsultAnalyticsQuery(period);
  const {
    data: taxationData,
    isLoading: taxationLoading,
    isFetching: taxationFetching,
    error: taxationError,
    refetch: refetchTaxation,
  } = useGetTaxationAnalyticsQuery(period);

  const { info, isLoading: isProfileLoading } = useAppSelector(
    (state) => state.profile
  );

  if (!isProfileLoading && info?.role !== "SUPER_ADMIN" && info?.role !== "ADMIN") {
    return (
      <div className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">403</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You are not authorized to access this content.
          </h2>
        </div>
        <Button
          variant="outline"
          className="cursor-pointer"
          onClick={() => (window.location.href = "/")}
        >
          Back to home
        </Button>
      </div>
    );
  }

  const error =
    dashboardError || eventError || travelError || consultError || taxationError;
  const isFetching =
    dashboardFetching || eventFetching || travelFetching || consultFetching || taxationFetching;

  const refreshAll = () => {
    refetchDashboard();
    refetchEvents();
    refetchTravel();
    refetchConsult();
    refetchTaxation();
  };

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-600">
            Analytics
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Module analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Bookings, revenue and payment health across the business.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="h-9 w-[148px] text-xs">
              <CalendarDays className="mr-1.5 size-3.5 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PERIODS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            className="h-9 text-xs"
            onClick={refreshAll}
            disabled={isFetching}
          >
            <RefreshCw className={`mr-1.5 size-3.5 ${isFetching ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm">
          <p className="font-medium text-destructive">Unable to load analytics data.</p>
          <p className="mt-1 text-muted-foreground">
            {typeof error === "string"
              ? error
              : "Please try refreshing the page or widening the period."}
          </p>
        </div>
      ) : null}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full min-w-0">
        <div className="w-full overflow-x-auto pb-1 [scrollbar-width:thin]">
          <TabsList className="flex h-auto w-max min-w-full flex-nowrap justify-start gap-1 p-1 sm:grid sm:w-full sm:grid-cols-5">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="dashboard" className="mt-4">
          <DashboardOverview
            isLoading={isProfileLoading || dashboardLoading}
            data={dashboardData}
            eventData={eventData}
            travelData={travelData}
            consultData={consultData}
            taxationData={taxationData}
          />
        </TabsContent>

        <TabsContent value="events" className="mt-4">
          <EventsAnalytics data={eventData} isLoading={isProfileLoading || eventLoading} />
        </TabsContent>

        <TabsContent value="travel" className="mt-4">
          <TravelAnalytics data={travelData} isLoading={isProfileLoading || travelLoading} />
        </TabsContent>

        <TabsContent value="consult" className="mt-4">
          <ConsultAnalytics data={consultData} isLoading={isProfileLoading || consultLoading} />
        </TabsContent>

        <TabsContent value="taxation" className="mt-4">
          <TaxationAnalytics data={taxationData} isLoading={isProfileLoading || taxationLoading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
