"use client";

import Link from "next/link";
import {
  ActivityIcon,
  ArrowRightIcon,
  CalendarCheckIcon,
  FileTextIcon,
  HandCoinsIcon,
  InboxIcon,
  Loader2Icon,
  UsersIcon,
} from "lucide-react";

import { ClientActivityKindEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import {
  useGetMyAgentActivitiesQuery,
  useGetMyAgentSessionsQuery,
  useGetMyClientActivityQuery,
  useGetMyClientsQuery,
  useGetMySummaryQuery,
} from "@/store/api/agent-api";

function formatDate(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

function formatDuration(seconds?: number | null) {
  if (!seconds || seconds <= 0) return "—";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

const KIND_META: Record<
  string,
  { label: string; icon: typeof InboxIcon }
> = {
  [ClientActivityKindEnum.BOOKING]: { label: "Bookings", icon: CalendarCheckIcon },
  [ClientActivityKindEnum.INQUIRY]: { label: "Inquiries", icon: InboxIcon },
  [ClientActivityKindEnum.FILING]: { label: "Filings", icon: FileTextIcon },
  [ClientActivityKindEnum.DONATION]: { label: "Contributions", icon: HandCoinsIcon },
};

/**
 * Broker home for agents: their own profile + KPIs, the clients they invited,
 * and everything those clients did across every module (derived server-side
 * from source records — see clientActivity.service).
 */
export function AgentDashboard() {
  const profile = useAppSelector((state) => state.profile.info);

  const { data: summary, isLoading: summaryLoading } = useGetMySummaryQuery();
  const { data: clients, isLoading: clientsLoading } = useGetMyClientsQuery({
    limit: 5,
  });
  const { data: feed, isLoading: feedLoading } = useGetMyClientActivityQuery({
    limit: 8,
  });
  const { data: ownActivities, isLoading: ownLoading } =
    useGetMyAgentActivitiesQuery({ limit: 5 });
  const { data: sessions, isLoading: sessionsLoading } =
    useGetMyAgentSessionsQuery({ limit: 5 });

  if (summaryLoading || !summary) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  const kpis = [
    {
      label: "My clients",
      value: summary.clients.total,
      hint: `${summary.clients.active} active · ${summary.clients.pendingInvitation} pending`,
      icon: UsersIcon,
    },
    {
      label: "Client records",
      value: summary.clientActivity.total,
      hint: `${summary.clientActivity.today} today`,
      icon: ActivityIcon,
    },
    {
      label: "My activities",
      value: summary.ownActivity.total,
      hint: `${summary.ownActivity.today} today`,
      icon: ActivityIcon,
    },
    {
      label: "Sessions",
      value: summary.sessions.totalSessions,
      hint: `${summary.sessions.activeSessions} active now`,
      icon: CalendarCheckIcon,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Own profile */}
      <div className="rounded-xl border bg-background p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
              {profile?.name?.slice(0, 2).toUpperCase() ?? "AG"}
            </div>
            <div>
              <h1 className="text-xl font-semibold">{profile?.name}</h1>
              <p className="text-sm text-muted-foreground">{profile?.email}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {profile?.role?.replaceAll("_", " ")}
              </p>
            </div>
          </div>
          <Link
            href="/my-clients"
            className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            View my clients <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border bg-background p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase text-muted-foreground">
                {kpi.label}
              </p>
              <kpi.icon className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold">{kpi.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{kpi.hint}</p>
          </div>
        ))}
      </div>

      {/* Client activity breakdown */}
      <div className="rounded-xl border bg-background p-5 shadow-sm">
        <h3 className="font-semibold">Client activity by type</h3>
        <p className="text-sm text-muted-foreground">
          Derived live from bookings, inquiries, filings and contributions across
          every module.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(KIND_META).map(([kind, meta]) => (
            <div key={kind} className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center gap-2">
                <meta.icon className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">{meta.label}</span>
              </div>
              <p className="mt-2 text-2xl font-semibold">
                {summary.clientActivity.byKind[
                  kind as keyof typeof summary.clientActivity.byKind
                ] ?? 0}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* My clients */}
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h3 className="font-semibold">My clients</h3>
              <p className="text-sm text-muted-foreground">
                {summary.clients.total} invited
              </p>
            </div>
            <Link
              href="/my-clients"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              View all
            </Link>
          </div>
          {clientsLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
              ))}
            </div>
          ) : clients?.results?.length ? (
            <div className="divide-y">
              {clients.results.map((client) => (
                <Link
                  key={client.id}
                  href={`/my-clients/${client.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {client.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {client.email}
                    </p>
                  </div>
                  <div className="shrink-0 text-right text-xs text-muted-foreground">
                    <p className="font-medium text-foreground">
                      {client.recordCount} records
                    </p>
                    <p>{formatDate(client.lastActivityAt)}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
              <UsersIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">No clients yet</p>
              <p className="text-sm text-muted-foreground">
                Invite a client and everything they do will show up here.
              </p>
            </div>
          )}
        </div>

        {/* Merged client activity feed */}
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h3 className="font-semibold">Recent client activity</h3>
              <p className="text-sm text-muted-foreground">
                {feed?.totalResults ?? 0} records across all modules
              </p>
            </div>
          </div>
          {feedLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
              ))}
            </div>
          ) : feed?.results?.length ? (
            <div className="divide-y">
              {feed.results.map((item) => (
                <div
                  key={`${item.source}-${item.id}`}
                  className="flex items-start justify-between gap-4 px-5 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.label}
                      {item.status ? ` · ${item.status}` : ""}
                      {item.module ? ` · ${item.module}` : ""}
                    </p>
                  </div>
                  <time className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(item.createdAt)}
                  </time>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
              <ActivityIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">No client activity yet</p>
              <p className="text-sm text-muted-foreground">
                Bookings, inquiries, filings and contributions from your clients
                will appear here.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Own activity + sessions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="border-b px-5 py-4">
            <h3 className="font-semibold">My recent activity</h3>
            <p className="text-sm text-muted-foreground">
              {summary.ownActivity.total} recorded actions
            </p>
          </div>
          {ownLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
              ))}
            </div>
          ) : ownActivities?.results?.length ? (
            <div className="divide-y">
              {ownActivities.results.map((item) => (
                <div key={item.id} className="px-5 py-3">
                  <p className="text-sm font-medium">{item.description}</p>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {item.category} · {item.action}
                    </span>
                    <time>{formatDate(item.createdAt)}</time>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-5 py-10 text-sm text-muted-foreground">
              No activity recorded yet.
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="border-b px-5 py-4">
            <h3 className="font-semibold">My sessions</h3>
            <p className="text-sm text-muted-foreground">
              {summary.sessions.activeSessions} active ·{" "}
              {summary.sessions.totalSessions} total
            </p>
          </div>
          {sessionsLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
              ))}
            </div>
          ) : sessions?.results?.length ? (
            <div className="divide-y">
              {sessions.results.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between gap-4 px-5 py-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {formatDate(session.loginAt)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {session.browser ?? "Unknown browser"} ·{" "}
                      {session.os ?? "Unknown OS"}
                    </p>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <p className="font-medium">
                      {session.logoutAt
                        ? formatDuration(session.durationSec)
                        : "Active"}
                    </p>
                    <p>{session.ip ?? "No IP"}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-5 py-10 text-sm text-muted-foreground">
              No sessions recorded.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
