"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@workspace/ui/components/button";
import { useAppSelector } from "@/hooks/use-app-selector";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import { Calendar, TrendingUp, Users, DollarSign, Package, Plane, CalendarCheck, FileText } from "lucide-react";
import { useGetDashboardAnalyticsQuery, useGetEventAnalyticsQuery, useGetTravelAnalyticsQuery, useGetConsultAnalyticsQuery, useGetTaxationAnalyticsQuery, EventAnalyticsPeriod } from "@/store/api/analytics-api";
import { DashboardOverview } from "@/components/analytics/dashboard-overview";
const AnalyticsDashboard: React.FC = () => {
  const [period, setPeriod] = useState("30d");
  const [activeTab, setActiveTab] = useState("dashboard");
  // API queries for real data
  const { data: dashboardData, isLoading: dashboardLoading, error: dashboardError } = useGetDashboardAnalyticsQuery(period);
  const { data: eventData, isLoading: eventLoading, error: eventError } = useGetEventAnalyticsQuery({ period: period as EventAnalyticsPeriod });
  const { data: travelData, isLoading: travelLoading, error: travelError } = useGetTravelAnalyticsQuery(period);
  const { data: consultData, isLoading: consultLoading, error: consultError } = useGetConsultAnalyticsQuery(period);
  const { data: taxationData, isLoading: taxationLoading, error: taxationError } = useGetTaxationAnalyticsQuery(period);
  const { info, isLoading: isProfileLoading } = useAppSelector((state) => state.profile);
  // Access control check
  if (!isProfileLoading && info?.role !== "SUPER_ADMIN" && info?.role !== "ADMIN") {
    return (
      <div className="w-full min-h-dvh flex flex-col justify-center items-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">403</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You are not authorized to access this content.
          </h2>
        </div>
        <Button variant="outline" className="cursor-pointer" onClick={() => window.location.href = "/"}>
          Back to home
        </Button>
      </div>
    );
  }
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };
  const getCurrentData = () => {
    switch (activeTab) {
      case "dashboard":
        return dashboardData;
      case "events":
        return eventData;
      case "travel":
        return travelData;
      case "consult":
        return consultData;
      case "taxation":
        return taxationData;
      default:
        return dashboardData;
    }
  };
  const isLoading = isProfileLoading || dashboardLoading || eventLoading || travelLoading || consultLoading || taxationLoading;
  const error = dashboardError || eventError || travelError || consultError || taxationError;
  const data = getCurrentData() as any;
  // Calculate percentages for dashboard pie charts
  const getEventPaidPercentage = () => {
    if (!data?.totals?.events || !eventData?.revenueByStatus) return 0;
    const paidCount = eventData?.revenueByStatus.find((item: { status: string }) => item.status === 'PAID')?.count || 0;
    return (paidCount / data.totals.events) * 100;
  };
  const getFlightPaidPercentage = () => {
    if (!data?.totals?.flights || !travelData?.flightPaymentStatus) return 0;
    const paidCount = travelData.flightPaymentStatus.find((item: { _id: string; }) => item._id === 'PAID')?.count || 0;
    return (paidCount / data.totals.flights) * 100;
  };
  const getPackagePaidPercentage = () => {
    if (!data?.totals?.packages || !travelData?.packagePaymentStatus) return 0;
    const paidCount = travelData.packagePaymentStatus.find((item: { _id: string; }) => item._id === 'PAID')?.count || 0;
    return (paidCount / data.totals.packages) * 100;
  };
  // Skeleton loading components
  const SkeletonCard = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-20" />
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonRevenueCard = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-3 w-32" />
          <div className="space-y-2">
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-12" />
            </div>
            <Skeleton className="h-2 w-full" />
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-12" />
            </div>
            <Skeleton className="h-2 w-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonChartCard = () => (
    <Card className="min-w-0 col-span-1 lg:col-span-4">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <Skeleton className="h-5 w-40 mb-3" />
            <div className="space-y-2">
              {[...Array(7)].map((_, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-8" />
                    </div>
                    <Skeleton className="h-3 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonActivityCard = () => (
    <Card className="min-w-0 col-span-1 lg:col-span-3">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Skeleton className="h-5 w-24 mb-2" />
            {[...Array(3)].map((_, index) => (
              <Skeleton key={index} className="h-12 w-full mb-1" />
            ))}
          </div>
          <div>
            <Skeleton className="h-5 w-24 mb-2" />
            {[...Array(3)].map((_, index) => (
              <Skeleton key={index} className="h-12 w-full mb-1" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonTabCard = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonTabContentCard = () => (
    <Card className="min-w-0 col-span-1 lg:col-span-3">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
              <Skeleton className="h-4 w-20" />
              <div className="min-w-0 break-words text-left sm:text-right">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
  const SkeletonTabContentWideCard = () => (
    <Card className="min-w-0 col-span-1 lg:col-span-4">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
              <Skeleton className="h-4 w-20" />
              <div className="min-w-0 break-words text-left sm:text-right">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  if (activeTab === "dashboard") {
    return (
      <DashboardOverview
        period={period}
        setPeriod={setPeriod}
        onRefresh={() => window.location.reload()}
        isLoading={isLoading}
        data={dashboardData}
        eventData={eventData}
        travelData={travelData}
        formatCurrency={formatCurrency}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-4 overflow-x-hidden px-3 py-4 sm:space-y-6 sm:px-4 lg:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive insights across all modules
          </p>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:flex-nowrap sm:gap-4">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[160px] max-w-full sm:w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last 1 year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="shrink-0" onClick={() => window.location.reload()}>
            <Calendar className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>
      </div>
      {error && (
        <div className="bg-destructive text-destructive-foreground p-4 rounded-md">
          <p className="font-medium">Error occurred while fetching analytics data.</p>
          <p className="text-sm">{typeof error === "string" ? error : "Please try refreshing the page."}</p>
        </div>
      )}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full min-w-0">
        <div className="w-full overflow-x-auto pb-1 [scrollbar-width:thin]">
        <TabsList className="flex h-auto w-max min-w-full flex-nowrap justify-start gap-1 p-1 sm:grid sm:w-full sm:grid-cols-5">
          <TabsTrigger value="dashboard" className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm">Dashboard</TabsTrigger>
          <TabsTrigger value="events" className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm">Events</TabsTrigger>
          <TabsTrigger value="travel" className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm">Travel</TabsTrigger>
          <TabsTrigger value="consult" className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm">Consult</TabsTrigger>
          <TabsTrigger value="taxation" className="min-w-[92px] shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:min-w-0 sm:text-sm">Taxation</TabsTrigger>
        </TabsList>
        </div>
        {/* Dashboard Tab */}
        <TabsContent value="dashboard">
          {dashboardLoading ? (
            <div className="space-y-6">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonRevenueCard />
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                <SkeletonChartCard />
                <SkeletonActivityCard />
              </div>
            </div>
          ) : (
            <>
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {/* Total Events with Pie Chart */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <div>
                        <div className="break-words text-xl font-bold sm:text-2xl">{data?.totals?.events || 0}</div>
                        <p className="break-words text-xs text-muted-foreground">Event bookings</p>
                      </div>
                      <div className="relative w-16 h-16">
                        <svg className="w-16 h-16 transform -rotate-90">
                          {/* Background circle */}
                          <circle cx="32" cy="32" r="28" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                          {/* Paid bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#10b981" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.events || 0) * getEventPaidPercentage() / 100 * 176) / (data?.totals?.events || 1)} 176`}
                            strokeLinecap="round"
                          />
                          {/* Pending bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#f59e0b" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.events || 0) * (100 - getEventPaidPercentage()) / 100 * 176) / (data?.totals?.events || 1)} 176`}
                            strokeDashoffset={`-${((data?.totals?.events || 0) * getEventPaidPercentage() / 100 * 176) / (data?.totals?.events || 1)}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold">{Math.round(getEventPaidPercentage())}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1 text-xs">
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                        <span className="text-green-600">✓ Paid: {Math.round((data?.totals?.events || 0) * getEventPaidPercentage() / 100)}</span>
                        <span className="text-orange-600">⏳ Pending: {Math.round((data?.totals?.events || 0) * (100 - getEventPaidPercentage()) / 100)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* Total Flights with Pie Chart */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Flights</CardTitle>
                    <Plane className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <div>
                        <div className="break-words text-xl font-bold sm:text-2xl">{data?.totals?.flights || 0}</div>
                        <p className="break-words text-xs text-muted-foreground">Flight bookings</p>
                      </div>
                      <div className="relative w-16 h-16">
                        <svg className="w-16 h-16 transform -rotate-90">
                          {/* Background circle */}
                          <circle cx="32" cy="32" r="28" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                          {/* Paid bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#3b82f6" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.flights || 0) * getFlightPaidPercentage() / 100 * 176) / (data?.totals?.flights || 1)} 176`}
                            strokeLinecap="round"
                          />
                          {/* Pending bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#ef4444" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.flights || 0) * (100 - getFlightPaidPercentage()) / 100 * 176) / (data?.totals?.flights || 1)} 176`}
                            strokeDashoffset={`-${((data?.totals?.flights || 0) * getFlightPaidPercentage() / 100 * 176) / (data?.totals?.flights || 1)}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold">{Math.round(getFlightPaidPercentage())}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1 text-xs">
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                        <span className="text-blue-600">✓ Paid: {Math.round((data?.totals?.flights || 0) * getFlightPaidPercentage() / 100)}</span>
                        <span className="text-red-600">❌ Pending: {Math.round((data?.totals?.flights || 0) * (100 - getFlightPaidPercentage()) / 100)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* Total Packages with Pie Chart */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Packages</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <div>
                        <div className="break-words text-xl font-bold sm:text-2xl">{data?.totals?.packages || 0}</div>
                        <p className="break-words text-xs text-muted-foreground">Package bookings</p>
                      </div>
                      <div className="relative w-16 h-16">
                        <svg className="w-16 h-16 transform -rotate-90">
                          {/* Background circle */}
                          <circle cx="32" cy="32" r="28" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                          {/* Paid bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#8b5cf6" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.packages || 0) * getPackagePaidPercentage() / 100 * 176) / (data?.totals?.packages || 1)} 176`}
                            strokeLinecap="round"
                          />
                          {/* Pending bookings arc */}
                          <circle 
                            cx="32" cy="32" r="28" 
                            fill="none" 
                            stroke="#f59e0b" 
                            strokeWidth="4"
                            strokeDasharray={`${((data?.totals?.packages || 0) * (100 - getPackagePaidPercentage()) / 100 * 176) / (data?.totals?.packages || 1)} 176`}
                            strokeDashoffset={`-${((data?.totals?.packages || 0) * getPackagePaidPercentage() / 100 * 176) / (data?.totals?.packages || 1)}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold">{Math.round(getPackagePaidPercentage())}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1 text-xs">
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                        <span className="text-purple-600">✓ Paid: {Math.round((data?.totals?.packages || 0) * getPackagePaidPercentage() / 100)}</span>
                        <span className="text-orange-600">⏳ Pending: {Math.round((data?.totals?.packages || 0) * (100 - getPackagePaidPercentage()) / 100)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* Total Revenue with Status Breakdown */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="break-words text-xl font-bold sm:text-2xl">
                        {formatCurrency((data?.revenue?.events || 0) + (data?.revenue?.travel || 0))}
                      </div>
                      <p className="break-words text-xs text-muted-foreground">
                        Events: {formatCurrency(data?.revenue?.events || 0)} | 
                        Travel: {formatCurrency(data?.revenue?.travel || 0)}
                      </p>
                      {/* Revenue Status Breakdown */}
                      <div className="mt-3 space-y-2">
                        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs">
                          <span className="text-green-600 font-medium">Events Revenue Status</span>
                          <span className="text-green-600">90% Paid</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full w-9/12"></div>
                          <div className="bg-orange-500 h-2 rounded-full w-3/12"></div>
                        </div>
                        <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs">
                          <span className="text-blue-600 font-medium">Travel Revenue Status</span>
                          <span className="text-blue-600">89% Paid</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full w-9/12"></div>
                          <div className="bg-red-500 h-2 rounded-full w-3/12"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                {/* Bookings Summary with Charts */}
                <Card className="min-w-0 col-span-1 lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Bookings Overview</CardTitle>
                    <CardDescription>Visual summary of all bookings by category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Bar Chart for Bookings */}
                      <div>
                        <h4 className="font-semibold mb-3 text-gray-700">Total Bookings by Category</h4>
                        <div className="space-y-2">
                          {[
                            { label: 'Events', value: data?.totals?.events || 0, color: 'bg-blue-500' },
                            { label: 'Flights', value: data?.totals?.flights || 0, color: 'bg-green-500' },
                            { label: 'Packages', value: data?.totals?.packages || 0, color: 'bg-purple-500' },
                            { label: 'Appointments', value: data?.totals?.appointments || 0, color: 'bg-orange-500' },
                            { label: 'Instructors', value: data?.totals?.instructors || 0, color: 'bg-pink-500' },
                            { label: 'Tax Experts', value: data?.totals?.taxExperts || 0, color: 'bg-red-500' },
                            { label: 'Tax Filings', value: data?.totals?.taxFilings || 0, color: 'bg-indigo-500' }
                          ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="flex-1">
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="min-w-0 break-words font-medium">{item.label}</span>
                                  <span className="text-gray-600">{item.value}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                  <div 
                                    className={`h-3 rounded-full ${item.color} transition-all duration-500`}
                                    style={{ width: `${(item.value / Math.max(1, ...(Object.values(data?.totals || {}) as number[]))) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* Recent Activity */}
                <Card className="min-w-0 col-span-1 lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest bookings across modules</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-semibold">Event Bookings</h4>
                          <Button variant="outline" size="sm" asChild>
                            <Link href="/event-bookings">View All</Link>
                          </Button>
                        </div>
                        {data?.recentActivity?.eventBookings.map((booking:any, index:any) => (
                          <div key={index} className="mb-1 min-w-0 break-words rounded-lg border border-white/20 bg-white/30 p-3 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
                            <span className="min-w-0 break-words font-medium">{booking.referenceNumber}</span> - {booking.customer?.name} - {formatCurrency(booking.totalAmount)}
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-semibold">Travel Bookings</h4>
                          <Button variant="outline" size="sm" asChild>
                            <Link href="/travel-flight-bookings">View All</Link>
                          </Button>
                        </div>
                        {data?.recentActivity?.travelBookings.map((booking:any, index:any) => (
                          <div key={index} className="mb-1 min-w-0 break-words rounded-lg border border-white/20 bg-white/30 p-3 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
                            <span className="min-w-0 break-words font-medium">{booking.referenceNumber}</span> - {booking.firstName} {booking.lastName} - {formatCurrency(booking.payment?.amount || 0)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>
        {/* Events Tab */}
        <TabsContent value="events">
          {isLoading ? (
            <div className="space-y-6">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                <SkeletonTabContentCard />
                <SkeletonTabContentWideCard />
              </div>
            </div>
          ) : (
            <>
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                    <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">{eventData?.totalBookings || 0}</div>
                    <p className="break-words text-xs text-muted-foreground">Event bookings in period</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">
                      {formatCurrency(eventData?.totalRevenue || 0)}
                    </div>
                    <p className="break-words text-xs text-muted-foreground">All event revenue</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Paid Bookings</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">{eventData?.paidBookings || 0}</div>
                    <p className="break-words text-xs text-muted-foreground">Completed payments</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Top Event</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">{eventData?.topRevenueEvents?.[0]?.title || 'N/A'}</div>
                    <p className="break-words text-xs text-muted-foreground">{eventData?.topRevenueEvents?.[0] ? formatCurrency(eventData.topRevenueEvents[0].revenue) : 'No revenue data'}</p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                {/* Revenue by Status */}
                <Card className="min-w-0 col-span-1 lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Revenue by Status</CardTitle>
                    <CardDescription>Payment status distribution</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {eventData?.revenueByStatus && eventData.revenueByStatus.length > 0 ? (
                        eventData.revenueByStatus.map((item: { status: string; count: number; totalRevenue: number }, index: number) => (
                          <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="min-w-0 break-words font-medium">{item.status}</span>
                            <div className="min-w-0 break-words text-left sm:text-right">
                              <div className="font-bold">{item.count} bookings</div>
                              <div className="text-sm text-gray-600">
                                {item.totalRevenue > 0 ? formatCurrency(item.totalRevenue) : 'No revenue data'}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No revenue data available
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
                {/* Payment Methods */}
                <Card className="min-w-0 col-span-1 lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                    <CardDescription>Popular payment methods</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {eventData?.paymentMethods && eventData.paymentMethods.length > 0 ? (
                        eventData.paymentMethods.map((method: { method: string; count: number }, index: number) => (
                          <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="font-medium">
                              {method.method && method.method !== 'UNKNOWN' ? method.method : 'No payment method data'}
                            </span>
                            <div className="min-w-0 break-words text-left sm:text-right">
                              <div className="font-bold">{method.count} bookings</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No payment method data available
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>
        {/* Travel Tab */}
        <TabsContent value="travel">
          {isLoading ? (
            <div className="space-y-6">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                <SkeletonTabContentCard />
                <SkeletonTabContentWideCard />
              </div>
            </div>
          ) : (
            <>
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Flight Bookings</CardTitle>
                    <Plane className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">
                      {travelData?.flightBookings.reduce((sum, item) => sum + item.count, 0) || 0}
                    </div>
                    <p className="break-words text-xs text-muted-foreground">Total flight bookings</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Package Bookings</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">
                      {travelData?.packageBookings.reduce((sum, item) => sum + item.count, 0) || 0}
                    </div>
                    <p className="break-words text-xs text-muted-foreground">Total package bookings</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Flight Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">
                      {formatCurrency(travelData?.flightBookings.reduce((sum, item) => sum + item.revenue, 0) || 0)}
                    </div>
                    <p className="break-words text-xs text-muted-foreground">Flight bookings revenue</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Package Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="break-words text-xl font-bold sm:text-2xl">
                      {formatCurrency(travelData?.packageBookings.reduce((sum, item) => sum + item.revenue, 0) || 0)}
                    </div>
                    <p className="break-words text-xs text-muted-foreground">Package bookings revenue</p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid min-w-0 grid-cols-1 gap-4 mt-4 lg:grid-cols-7">
                {/* Flight Types */}
                <Card className="min-w-0 col-span-1 lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Flight Types</CardTitle>
                    <CardDescription>Domestic vs International</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {travelData?.flightBookings && travelData.flightBookings.length > 0 ? (
                        travelData.flightBookings.map((flight, index) => (
                          <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="min-w-0 break-words font-medium">{flight._id}</span>
                            <div className="min-w-0 break-words text-left sm:text-right">
                              <div className="font-bold">{flight.count} bookings</div>
                              <div className="text-sm text-gray-600">{formatCurrency(flight.revenue)}</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No flight booking data available
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
                {/* Popular Packages */}
                <Card className="min-w-0 col-span-1 lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Popular Packages</CardTitle>
                    <CardDescription>Top travel packages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {travelData?.packageBookings && travelData.packageBookings.length > 0 ? (
                        travelData.packageBookings.map((pkg, index) => (
                          <div key={index} className="flex min-w-0 flex-col gap-2 rounded border p-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="min-w-0 break-words font-medium">{pkg._id}</span>
                            <div className="min-w-0 break-words text-left sm:text-right">
                              <div className="font-bold">{pkg.count} bookings</div>
                              <div className="text-sm text-gray-600">{formatCurrency(pkg.revenue)}</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No package booking data available
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>
        {/* Consult Tab */}
        <TabsContent value="consult">
          {isLoading ? (
            <div className="space-y-6">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
              </div>
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Appointment Bookings</CardTitle>
                  <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {consultData?.appointmentBookings.reduce((sum, item) => sum + item.count, 0) || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Total appointments</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Instructor Bookings</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {consultData?.instructorBookings.reduce((sum, item) => sum + item.count, 0) || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Total instructor bookings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Paid Appointments</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {consultData?.appointmentPaymentStatus.find(item => item._id === 'PAID')?.count || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Completed payments</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Paid Instructors</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {consultData?.instructorPaymentStatus.find(item => item._id === 'PAID')?.count || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Completed payments</p>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
        {/* Taxation Tab */}
        <TabsContent value="taxation">
          {isLoading ? (
            <div className="space-y-6">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
                <SkeletonTabCard />
              </div>
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tax Expert Bookings</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {taxationData?.taxExpertBookings.reduce((sum, item) => sum + item.count, 0) || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Total tax expert bookings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tax Filings</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {taxationData?.taxFilings.reduce((sum, item) => sum + item.count, 0) || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Total tax filings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed Experts</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {taxationData?.taxExpertBookings.find(item => item._id === 'COMPLETED')?.count || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Completed bookings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Submitted Filings</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="break-words text-xl font-bold sm:text-2xl">
                    {taxationData?.taxFilings.find(item => item._id === 'SUBMITTED')?.count || 0}
                  </div>
                  <p className="break-words text-xs text-muted-foreground">Submitted filings</p>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default AnalyticsDashboard;
