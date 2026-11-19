"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ActivityIcon, SearchIcon, UserCogIcon, UserPlusIcon } from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import { Input } from "@workspace/ui/components/input";
import {
  AgentStatusEnum,
  Agent,
} from "@workspace/types/user";

import {
  useGetAgentsQuery,
  useGetAgentSummaryQuery,
} from "@/store/api/agent-api";
import { PermissionGate } from "@/components/shared/permission-gate";
import { Button } from "@workspace/ui/components/button";

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  INACTIVE: "bg-slate-100 text-slate-600 border-slate-200",
  TERMINATED: "bg-red-50 text-red-700 border-red-200",
};

export function AgentStatusBadge({ status }: { status?: AgentStatusEnum }) {
  if (!status) return <Badge variant="outline">UNKNOWN</Badge>;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        STATUS_STYLES[status] ?? "bg-slate-100 text-slate-600 border-slate-200"
      }`}
    >
      {status}
    </span>
  );
}

function SummaryCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: number | string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border bg-background p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function formatDate(value?: Date | string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

export function AgentDirectory() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>("ALL");
  const [page, setPage] = useState(1);

  const params = useMemo(
    () => ({
      search: search || undefined,
      agentStatus:
        status === "ALL" ? undefined : (status as AgentStatusEnum),
      page,
      limit: 25,
    }),
    [search, status, page]
  );

  const { data, isLoading, isFetching } = useGetAgentsQuery(params);
  const { data: summary } = useGetAgentSummaryQuery();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          label="Total agents"
          value={summary?.total ?? 0}
          hint={`${summary?.active ?? 0} active · ${summary?.pending ?? 0} pending`}
        />
        <SummaryCard
          label="Activities today"
          value={summary?.activitiesToday ?? 0}
          hint={`${summary?.activitiesThisWeek ?? 0} this week`}
        />
        <SummaryCard
          label="Active sessions"
          value={summary?.activeSessions ?? 0}
          hint="Currently signed in"
        />
        <SummaryCard
          label="Last activity"
          value={
            summary?.lastActivityAt
              ? new Date(summary.lastActivityAt).toLocaleDateString()
              : "—"
          }
          hint={
            summary?.lastActivityAt
              ? new Date(summary.lastActivityAt).toLocaleTimeString()
              : "No activity recorded yet"
          }
        />
      </div>

      <div className="rounded-xl border bg-background p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-[1.6fr_1fr]">
          <label className="relative">
            <SearchIcon className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search agents by name, email or phone"
              className="pl-9"
            />
          </label>
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="ALL">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PENDING">Pending</option>
            <option value="INACTIVE">Inactive</option>
            <option value="TERMINATED">Terminated</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="font-semibold">Agent directory</h2>
            <p className="text-sm text-muted-foreground">
              {data?.totalResults ?? 0} agents
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isFetching ? (
              <span className="text-xs text-muted-foreground">Updating…</span>
            ) : null}
            <PermissionGate permission="CREATE_AGENTS">
              <Button asChild size="sm">
                <Link href="/agents/invite">
                  <UserPlusIcon className="mr-2 size-4" /> Add agent
                </Link>
              </Button>
            </PermissionGate>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        ) : data?.results?.length ? (
          <div className="divide-y">
            {data.results.map((agent: Agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="grid gap-3 px-5 py-4 transition-colors hover:bg-muted/40 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {agent.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.email}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm">{agent.role?.replaceAll("_", " ")}</p>
                  <p className="text-xs text-muted-foreground">
                    Cross-module clients
                  </p>
                </div>
                <div>
                  <AgentStatusBadge status={agent.agentStatus} />
                </div>
                <div className="text-xs text-muted-foreground">
                  Joined {formatDate(agent.createdAt)}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
            <UserCogIcon className="size-8 text-muted-foreground" />
            <p className="font-medium">No agents match these filters</p>
            <p className="text-sm text-muted-foreground">
              Invite an agent from the Users page or adjust the filters.
            </p>
          </div>
        )}

        {!!data?.totalPages && data.totalPages > 1 ? (
          <div className="flex items-center justify-between border-t px-5 py-3 text-sm">
            <span className="text-muted-foreground">
              Page {data.page} of {data.totalPages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((value) => value - 1)}
                className="rounded-md border px-3 py-1.5 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={page >= data.totalPages}
                onClick={() => setPage((value) => value + 1)}
                className="rounded-md border px-3 py-1.5 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <ActivityIcon className="size-4" />
        Agent activity is recorded from real business actions, not page views.
      </div>
    </div>
  );
}
