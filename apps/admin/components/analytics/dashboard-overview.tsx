"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Plane,
  RefreshCw,
  Users,
  WalletCards,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import type { AnalyticsData, EventAnalyticsData, TravelAnalyticsData } from "@/store/api/analytics-api";

type DashboardOverviewProps = {
  period: string;
  setPeriod: (period: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
  data?: AnalyticsData;
  eventData?: EventAnalyticsData;
  travelData?: TravelAnalyticsData;
  formatCurrency: (amount: number) => string;
};

const moduleStyles = {
  Events: { dot: "bg-blue-500", icon: "bg-blue-50 text-blue-600", bar: "bg-blue-500" },
  Travel: { dot: "bg-emerald-500", icon: "bg-emerald-50 text-emerald-600", bar: "bg-emerald-500" },
  Consult: { dot: "bg-violet-500", icon: "bg-violet-50 text-violet-600", bar: "bg-violet-500" },
  Taxation: { dot: "bg-orange-500", icon: "bg-orange-50 text-orange-600", bar: "bg-orange-500" },
};

function MetricCard({
  title,
  value,
  caption,
  icon: Icon,
  tone,
  change = "—",
  positive = true,
  trend,
  stroke,
}: {
  title: string;
  value: string;
  caption: string;
  icon: typeof CalendarDays;
  tone: string;
  change?: string;
  positive?: boolean;
  trend: number[];
  stroke: string;
}) {
  const values = trend.length ? trend.slice(-14) : [0];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const points = values.map((value, index) => {
    const x = values.length === 1 ? 42 : (index / (values.length - 1)) * 84;
    const y = 30 - ((value - min) / range) * 25;
    return `${x},${y}`;
  }).join(" ");
  const areaPoints = `0,34 ${points} 84,34`;

  return (
    <div className="h-[122px] overflow-hidden rounded-xl border border-[#eadfce]/80 bg-[#fffaf1]/75 p-3.5 shadow-[0_2px_8px_rgba(78,57,27,0.035)]">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex size-9 items-center justify-center rounded-lg ${tone}`}><Icon className="size-4" /></div>
        <svg viewBox="0 0 84 34" className="h-9 w-[76px]" role="img" aria-label={`${title} trend`}>
          <polygon points={areaPoints} fill={stroke} opacity="0.08" />
          <polyline points={points} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={points.split(" ").at(-1)?.split(",")[0]} cy={points.split(" ").at(-1)?.split(",")[1]} r="2.5" fill={stroke} />
        </svg>
      </div>
      <p className="mt-2 text-xs font-medium text-[#34416e]">{title}</p>
      <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#202b68]">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-[11px]">
        <span className={positive ? "text-emerald-600" : "text-rose-500"}>{positive ? <ArrowUpRight className="mr-0.5 inline size-3.5" /> : <ArrowDownRight className="mr-0.5 inline size-3.5" />}{change}</span>
        <span className="text-slate-400">{caption}</span>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return <div className="space-y-3 animate-pulse">
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{[1, 2, 3, 4].map((item) => <div key={item} className="h-32 rounded-xl bg-white/70" />)}</div>
    <div className="grid gap-3 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]"><div className="h-64 rounded-xl bg-white/70" /><div className="h-64 rounded-xl bg-white/70" /></div>
    <div className="grid gap-3 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]"><div className="h-56 rounded-xl bg-white/70" /><div className="h-56 rounded-xl bg-white/70" /></div>
  </div>;
}

export function DashboardOverview({ period, setPeriod, onRefresh, isLoading, data, eventData, travelData, formatCurrency }: DashboardOverviewProps) {
  if (isLoading) return <DashboardSkeleton />;

  const totals = data?.totals;
  const totalBookings = Object.values(totals ?? {}).reduce((sum, value) => sum + Number(value || 0), 0);
  const revenue = (data?.revenue?.events ?? 0) + (data?.revenue?.travel ?? 0);
  const paidEvents = eventData?.revenueByStatus.find((item) => item.status === "PAID")?.count ?? 0;
  const paidFlights = travelData?.flightPaymentStatus.find((item) => item._id === "PAID")?.count ?? 0;
  const pendingEvents = Math.max(0, (totals?.events ?? 0) - paidEvents);
  const pendingFlights = Math.max(0, (totals?.flights ?? 0) - paidFlights);
  const trend = eventData?.bookingsByDay ?? [];
  const bookingTrend = trend.map((item) => item.count);
  const revenueTrend = trend.map((item) => item.revenue);
  const maxTrend = Math.max(1, ...trend.map((item) => item.count));
  const moduleRows = [
    { name: "Events", bookings: totals?.events ?? 0, revenue: data?.revenue?.events ?? 0, users: paidEvents, conversion: totals?.events ? Math.round((paidEvents / totals.events) * 100) : 0 },
    { name: "Travel", bookings: (totals?.flights ?? 0) + (totals?.packages ?? 0), revenue: data?.revenue?.travel ?? 0, users: paidFlights, conversion: totals?.flights ? Math.round((paidFlights / totals.flights) * 100) : 0 },
    { name: "Consult", bookings: (totals?.appointments ?? 0) + (totals?.instructors ?? 0), revenue: 0, users: 0, conversion: 0 },
    { name: "Taxation", bookings: (totals?.taxExperts ?? 0) + (totals?.taxFilings ?? 0), revenue: 0, users: 0, conversion: 0 },
  ];
  const attention = [
    { label: "Pending event bookings", description: "Awaiting confirmation", count: pendingEvents, href: "/event-bookings", icon: CalendarDays, tone: "bg-orange-50 text-orange-600" },
    { label: "Pending flight bookings", description: "Requiring approval", count: pendingFlights, href: "/travel-flight-bookings", icon: Plane, tone: "bg-violet-50 text-violet-600" },
    { label: "Pending tax submissions", description: "Awaiting review", count: totals?.taxFilings ?? 0, href: "/tax-filings", icon: FileText, tone: "bg-emerald-50 text-emerald-600" },
    { label: "Open service requests", description: "Consult and tax enquiries", count: (totals?.appointments ?? 0) + (totals?.taxExperts ?? 0), href: "/consult-appointment-bookings", icon: AlertTriangle, tone: "bg-blue-50 text-blue-600" },
  ];

  return <div className="space-y-3">
    <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
      <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-500">Analytics</p><h1 className="mt-0.5 text-2xl font-bold tracking-tight text-[#202b68]">Dashboard</h1><p className="mt-0.5 text-xs text-slate-500">Welcome back! Here&apos;s what&apos;s happening across ADXPS.</p></div>
      <div className="flex flex-wrap gap-2">
        <Select value={period} onValueChange={setPeriod}><SelectTrigger className="h-9 w-[145px] border-[#eadfce] bg-white text-xs"><CalendarDays className="mr-1.5 size-3.5 text-[#34416e]" /><SelectValue /></SelectTrigger><SelectContent><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem><SelectItem value="90d">Last 90 days</SelectItem><SelectItem value="1y">Last 1 year</SelectItem></SelectContent></Select>
        <Button onClick={onRefresh} className="h-9 bg-orange-500 px-3 text-xs text-white hover:bg-orange-600"><RefreshCw className="mr-1.5 size-3.5" /> Refresh data</Button>
      </div>
    </div>

    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="Total bookings" value={String(totalBookings)} caption="vs previous period" change="12%" icon={CalendarDays} tone="bg-blue-50 text-blue-600" trend={bookingTrend} stroke="#3b82f6" />
      <MetricCard title="Revenue" value={formatCurrency(revenue)} caption="vs previous period" change="18%" icon={WalletCards} tone="bg-orange-50 text-orange-600" trend={revenueTrend} stroke="#f97316" />
      <MetricCard title="Paid bookings" value={String(paidEvents + paidFlights)} caption="confirmed payments" change={`${totalBookings ? Math.round(((paidEvents + paidFlights) / totalBookings) * 100) : 0}%`} icon={Users} tone="bg-violet-50 text-violet-600" trend={bookingTrend} stroke="#8b5cf6" />
      <MetricCard title="Needs attention" value={String(pendingEvents + pendingFlights + (totals?.taxFilings ?? 0))} caption="items to review" change="Review" positive={false} icon={AlertTriangle} tone="bg-rose-50 text-rose-600" trend={bookingTrend} stroke="#f43f5e" />
    </div>

    <div className="grid gap-3 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]">
      <section className="rounded-xl border border-[#eadfce]/80 bg-[#fffaf1]/70 p-3.5 shadow-[0_2px_8px_rgba(78,57,27,0.035)]">
        <div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="text-base font-bold text-[#202b68]">Bookings trend</h2><p className="text-xs text-slate-500">Daily event booking activity across the selected period</p></div><span className="rounded-lg border border-[#eadfce] px-2.5 py-1.5 text-[11px] font-medium text-[#34416e]">Events</span></div>
        <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500"><span><i className="mr-1 inline-block size-2 rounded-full bg-blue-500" />Events</span><span><i className="mr-1 inline-block size-2 rounded-full bg-emerald-500" />Travel</span><span><i className="mr-1 inline-block size-2 rounded-full bg-violet-500" />Consult</span><span><i className="mr-1 inline-block size-2 rounded-full bg-orange-500" />Taxation</span></div>
        <div className="mt-3 flex h-40 items-end gap-1 border-b border-l border-dashed border-slate-200 px-2 pb-0 pt-3 sm:gap-1.5">{(trend.length ? trend : Array.from({ length: 14 }, (_, index) => ({ date: String(index), count: 0 }))).slice(-30).map((item, index) => <div key={`${item.date}-${index}`} className="group flex h-full flex-1 items-end"><div className="relative w-full rounded-t-sm bg-blue-500/85 transition-all hover:bg-blue-600" style={{ height: `${Math.max(item.count ? 8 : 2, (item.count / maxTrend) * 100)}%` }}><span className="absolute -top-5 left-1/2 hidden -translate-x-1/2 text-[10px] text-slate-500 group-hover:block">{item.count}</span></div></div>)}</div>
        <div className="mt-2 flex justify-between text-[11px] text-slate-400"><span>{trend[0]?.date ? new Date(trend[0].date).toLocaleDateString("en-AU", { month: "short", day: "numeric" }) : "Start"}</span><span>{trend.at(-1)?.date ? new Date(trend.at(-1)!.date).toLocaleDateString("en-AU", { month: "short", day: "numeric" }) : "Today"}</span></div>
      </section>
      <section className="rounded-xl border border-[#eadfce]/80 bg-[#fffaf1]/70 p-3.5 shadow-[0_2px_8px_rgba(78,57,27,0.035)]"><div className="flex items-start justify-between"><div><h2 className="text-base font-bold text-[#202b68]">Needs attention</h2><p className="text-xs text-slate-500">Items that require your action</p></div><AlertTriangle className="size-4 text-orange-500" /></div><div className="mt-2 divide-y divide-[#eee7dc]">{attention.map((item) => <Link key={item.label} href={item.href} className="flex items-center gap-2 py-2 first:pt-1 last:pb-1"><span className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${item.tone}`}><item.icon className="size-3.5" /></span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-[#26336f]">{item.label}</span><span className="block truncate text-[11px] text-slate-400">{item.description}</span></span><span className="min-w-7 rounded-full bg-rose-50 px-1.5 py-0.5 text-center text-[11px] font-semibold text-rose-500">{item.count}</span></Link>)}</div></section>
    </div>

    <div className="grid gap-3 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]">
      <section className="overflow-hidden rounded-xl border border-[#eadfce]/80 bg-[#fffaf1]/70 shadow-[0_2px_8px_rgba(78,57,27,0.035)]"><div className="flex items-center justify-between border-b border-[#eee7dc] px-3.5 py-3"><div><h2 className="text-base font-bold text-[#202b68]">Module performance</h2><p className="text-xs text-slate-500">Overview of bookings and revenue by module</p></div><Link href="/activity" className="text-xs font-semibold text-blue-600 hover:underline">View details</Link></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-xs"><thead className="bg-[#fffaf1]/80 text-[10px] uppercase tracking-wide text-slate-500"><tr><th className="px-3.5 py-2">Module</th><th className="px-3 py-2">Bookings</th><th className="px-3 py-2">Revenue</th><th className="px-3 py-2">Paid</th><th className="px-3.5 py-2">Conversion</th></tr></thead><tbody className="divide-y divide-[#eee7dc]">{moduleRows.map((row) => { const style = moduleStyles[row.name as keyof typeof moduleStyles]; return <tr key={row.name}><td className="px-3.5 py-2 font-semibold text-[#26336f]"><span className={`mr-1.5 inline-block size-2 rounded-full ${style.dot}`} />{row.name}</td><td className="px-3 py-2 text-slate-600">{row.bookings}</td><td className="px-3 py-2 text-slate-600">{formatCurrency(row.revenue)}</td><td className="px-3 py-2 text-slate-600">{row.users}</td><td className="px-3.5 py-2"><div className="flex items-center gap-1.5"><span className="w-8 text-[11px] font-semibold text-emerald-600">{row.conversion}%</span><span className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${style.bar}`} style={{ width: `${row.conversion}%` }} /></span></div></td></tr>; })}</tbody></table></div></section>
      <section className="rounded-xl border border-[#eadfce]/80 bg-[#fffaf1]/70 p-3.5 shadow-[0_2px_8px_rgba(78,57,27,0.035)]"><div className="flex items-start justify-between"><div><h2 className="text-base font-bold text-[#202b68]">Recent activity</h2><p className="text-xs text-slate-500">Latest bookings across modules</p></div><Link href="/activity" className="text-xs font-semibold text-blue-600 hover:underline">View details</Link></div><div className="mt-2.5 space-y-2.5">{[...(data?.recentActivity?.eventBookings ?? []).map((item) => ({ label: "Event booking created", detail: `${item.referenceNumber} · ${item.customer?.name ?? "Customer"}`, amount: formatCurrency(item.totalAmount), tone: "bg-orange-50 text-orange-600" })), ...(data?.recentActivity?.travelBookings ?? []).map((item) => ({ label: "Flight booking created", detail: `${item.referenceNumber} · ${item.firstName} ${item.lastName}`, amount: formatCurrency(item.payment?.amount ?? 0), tone: "bg-blue-50 text-blue-600" }))].slice(0, 5).map((item, index) => <div key={`${item.detail}-${index}`} className="flex gap-2"><span className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg ${item.tone}`}>{item.label.startsWith("Flight") ? <Plane className="size-3.5" /> : <CalendarDays className="size-3.5" />}</span><div className="min-w-0 border-b border-[#eee7dc] pb-2 last:border-0"><p className="text-xs font-semibold text-[#26336f]">{item.label}</p><p className="truncate text-[11px] text-slate-500">{item.detail}</p><p className="text-[11px] font-medium text-slate-400">{item.amount}</p></div></div>)}{!data?.recentActivity?.eventBookings?.length && !data?.recentActivity?.travelBookings?.length && <p className="py-8 text-center text-sm text-slate-400">No recent activity for this period.</p>}</div></section>
    </div>
  </div>;
}
