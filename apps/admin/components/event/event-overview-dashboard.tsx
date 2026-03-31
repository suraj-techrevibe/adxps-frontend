"use client";

import React, { useState } from "react";
import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import { Calendar, TrendingUp, Users, DollarSign, CalendarCheck } from "lucide-react";
import { useGetEventAnalyticsQuery } from "@/store/api/analytics-api";

const EventOverviewDashboard: React.FC = () => {
  const [period, setPeriod] = useState("30d");

  const { data: eventData, isLoading, error } = useGetEventAnalyticsQuery(period);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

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
    <Card className="col-span-3">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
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

  const SkeletonTabContentWideCard = () => (
    <Card className="col-span-4">
      <CardHeader>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Overview</h1>
          <p className="text-muted-foreground">Event analytics and booking insights</p>
        </div>
        <div className="flex gap-4">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last 1 year</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => window.location.reload()}>
            <Calendar className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>
      </div>

      {error && (
        <div className="bg-destructive text-destructive-foreground p-4 rounded-md">
          <p className="font-medium">Error occurred while fetching event analytics data.</p>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <SkeletonTabCard />
            <SkeletonTabCard />
            <SkeletonTabCard />
            <SkeletonTabCard />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
            <SkeletonTabContentCard />
            <SkeletonTabContentWideCard />
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                <CalendarCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventData?.totalBookings || 0}</div>
                <p className="text-xs text-muted-foreground">Event bookings in period</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(
                    eventData?.revenueByStatus.reduce((sum, item) => sum + item.totalRevenue, 0) || 0
                  )}
                </div>
                <p className="text-xs text-muted-foreground">All event revenue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Paid Bookings</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {eventData?.revenueByStatus.find((item) => item._id === "PAID")?.count || 0}
                </div>
                <p className="text-xs text-muted-foreground">Completed payments</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Top Event</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventData?.topEvents[0]?.count || 0}</div>
                <p className="text-xs text-muted-foreground">{eventData?.topEvents[0]?._id || "N/A"}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
            {/* Revenue by Status */}
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Revenue by Status</CardTitle>
                <CardDescription>Payment status distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventData?.revenueByStatus && eventData.revenueByStatus.length > 0 ? (
                    eventData.revenueByStatus.map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded">
                        <span className="font-medium">{item._id}</span>
                        <div className="text-right">
                          <div className="font-bold">{item.count} bookings</div>
                          <div className="text-sm text-gray-600">
                            {item.totalRevenue > 0 ? formatCurrency(item.totalRevenue) : "No revenue data"}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gray-500 py-4">No revenue data available</div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Popular payment methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventData?.paymentMethods && eventData.paymentMethods.length > 0 ? (
                    eventData.paymentMethods.map((method, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded">
                        <span className="font-medium">
                          {method._id && method._id !== "NONE" ? method._id : "No payment method data"}
                        </span>
                        <div className="text-right">
                          <div className="font-bold">{method.count} bookings</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gray-500 py-4">No payment method data available</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default EventOverviewDashboard;
