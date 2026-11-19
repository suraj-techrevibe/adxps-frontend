"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { ActivityIcon, ClockIcon, Loader2Icon } from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";

import {
  AgentActivity,
  AgentSession,
  AgentStatusEnum,
} from "@workspace/types/user";
import {
  useGetAgentActivitiesQuery,
  useGetAgentByIdQuery,
  useGetAgentSessionsQuery,
  useUpdateAgentStatusMutation,
} from "@/store/api/agent-api";

import { AgentStatusBadge } from "./agent-directory";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "activities", label: "Activity Timeline" },
  { id: "sessions", label: "Sessions" },
  { id: "performance", label: "Performance" },
] as const;

type TabId = (typeof TABS)[number]["id"];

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

export function AgentDetail() {
  const params = useParams<{ agentId: string }>();
  const [tab, setTab] = useState<TabId>("overview");

  const { data, isLoading } = useGetAgentByIdQuery(params.agentId);
  const { data: activities, isLoading: activitiesLoading } =
    useGetAgentActivitiesQuery({ agentId: params.agentId, params: { limit: 50 } });
  const { data: sessions, isLoading: sessionsLoading } =
    useGetAgentSessionsQuery({ agentId: params.agentId, params: { limit: 50 } });
  const [updateStatus, { isLoading: updatingStatus }] =
    useUpdateAgentStatusMutation();

  async function handleStatusChange(status: AgentStatusEnum) {
    try {
      await updateStatus({ agentId: params.agentId, agentStatus: status }).unwrap();
      toast.success("Agent status updated");
    } catch {
      toast.error("Unable to update agent status");
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl border bg-background p-10 text-center">
        <p className="font-medium">Agent not found</p>
        <p className="text-sm text-muted-foreground">
          The agent may have been removed or you do not have access.
        </p>
      </div>
    );
  }

  const { agent, activitySummary, sessionStats } = data;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-background p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
              {agent.name?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{agent.name}</h2>
              <p className="text-sm text-muted-foreground">{agent.email}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {agent.role?.replaceAll("_", " ")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <AgentStatusBadge status={agent.agentStatus} />
            <select
              value={agent.agentStatus ?? ""}
              onChange={(event) =>
                handleStatusChange(event.target.value as AgentStatusEnum)
              }
              disabled={updatingStatus}
              className="h-9 rounded-md border bg-background px-3 text-sm"
            >
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="INACTIVE">Inactive</option>
              <option value="TERMINATED">Terminated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b pb-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-md px-3 py-2 text-sm ${
              tab === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs uppercase text-muted-foreground">Total activities</p>
              <p className="mt-2 text-2xl font-semibold">{activitySummary.total}</p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs uppercase text-muted-foreground">Today</p>
              <p className="mt-2 text-2xl font-semibold">{activitySummary.today}</p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs uppercase text-muted-foreground">Sessions</p>
              <p className="mt-2 text-2xl font-semibold">{sessionStats.totalSessions}</p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs uppercase text-muted-foreground">Last active</p>
              <p className="mt-2 text-sm font-medium">
                {formatDate(activitySummary.lastActivityAt)}
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-5">
            <h3 className="font-semibold">Profile</h3>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="font-medium">{agent.phone || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Joined</dt>
                <dd className="font-medium">{formatDate(agent.createdAt as string)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Email verified</dt>
                <dd className="font-medium">{agent.isEmailVerified ? "Yes" : "No"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Last login</dt>
                <dd className="font-medium">{formatDate(sessionStats.lastLoginAt)}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border bg-background p-5">
            <h3 className="font-semibold">Recent activity</h3>
            <div className="mt-3 divide-y">
              {data.recentActivities?.length ? (
                data.recentActivities.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-4 py-3">
                    <div>
                      <p className="text-sm font-medium">{item.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.category} · {item.action}
                      </p>
                    </div>
                    <time className="whitespace-nowrap text-xs text-muted-foreground">
                      {formatDate(item.createdAt)}
                    </time>
                  </div>
                ))
              ) : (
                <p className="py-6 text-sm text-muted-foreground">
                  No activity recorded yet.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "activities" ? (
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="border-b px-5 py-4">
            <h3 className="font-semibold">Activity timeline</h3>
            <p className="text-sm text-muted-foreground">
              {activities?.totalResults ?? 0} recorded activities
            </p>
          </div>
          {activitiesLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
              ))}
            </div>
          ) : activities?.results?.length ? (
            <div className="divide-y">
              {activities.results.map((item: AgentActivity) => (
                <div
                  key={item.id}
                  className="grid gap-3 px-5 py-4 md:grid-cols-[auto_1fr_auto] md:items-center"
                >
                  <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                    <ActivityIcon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.description}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.category} · {item.action}
                      {item.entityType ? ` · ${item.entityType}` : ""}
                      {item.entityId ? ` · ${item.entityId}` : ""}
                    </p>
                  </div>
                  <time className="text-xs text-muted-foreground">
                    {formatDate(item.createdAt)}
                  </time>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
              <ActivityIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">No activities yet</p>
              <p className="text-sm text-muted-foreground">
                Business actions performed by this agent will appear here.
              </p>
            </div>
          )}
        </div>
      ) : null}

      {tab === "sessions" ? (
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="border-b px-5 py-4">
            <h3 className="font-semibold">Login sessions</h3>
            <p className="text-sm text-muted-foreground">
              {sessionStats.activeSessions} active · {sessionStats.totalSessions} total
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
              {sessions.results.map((session: AgentSession) => (
                <div
                  key={session.id}
                  className="grid gap-3 px-5 py-4 md:grid-cols-[auto_1fr_1fr_auto] md:items-center"
                >
                  <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                    <ClockIcon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {formatDate(session.loginAt)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Last seen {formatDate(session.lastSeenAt)}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <p>{session.browser ?? "Unknown browser"} · {session.os ?? "Unknown OS"}</p>
                    <p>{session.ip ?? "No IP"}</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-medium">
                      {session.logoutAt ? formatDuration(session.durationSec) : "Active"}
                    </p>
                    <p className="text-muted-foreground">
                      {session.logoutAt ? formatDate(session.logoutAt) : "—"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
              <ClockIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">No sessions recorded</p>
              <p className="text-sm text-muted-foreground">
                Sessions start when the agent signs in.
              </p>
            </div>
          )}
        </div>
      ) : null}

      {tab === "performance" ? (
        <div className="rounded-xl border bg-dashed bg-background p-10 text-center">
          <p className="font-semibold">Performance arrives in Phase 2</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Customer acquisition, bookings, conversions and revenue attribution will
            be added after the activity layer is stable.
          </p>
        </div>
      ) : null}
    </div>
  );
}
