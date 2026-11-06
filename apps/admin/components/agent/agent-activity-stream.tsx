"use client";

import { useMemo, useState } from "react";
import { ActivityIcon, FilterIcon, XCircleIcon } from "lucide-react";

import { Input } from "@workspace/ui/components/input";
import {
  AgentActivity,
  AgentActivityActionEnum,
  AgentActivityCategoryEnum,
} from "@workspace/types/user";

import {
  useGetAgentsQuery,
  useGetGlobalAgentActivitiesQuery,
} from "@/store/api/agent-api";

const CATEGORIES = Object.values(AgentActivityCategoryEnum);
const ACTIONS = Object.values(AgentActivityActionEnum);

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function AgentActivityStream() {
  const [agentId, setAgentId] = useState("");
  const [category, setCategory] = useState("ALL");
  const [action, setAction] = useState("ALL");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);

  const { data: agents } = useGetAgentsQuery({ limit: 100 });
  const params = useMemo(
    () => ({
      agentId: agentId || undefined,
      category: category === "ALL" ? undefined : category,
      action: action === "ALL" ? undefined : action,
      from: from || undefined,
      to: to || undefined,
      page,
      limit: 25,
    }),
    [agentId, category, action, from, to, page]
  );
  const { data, isLoading, isFetching } = useGetGlobalAgentActivitiesQuery(params);

  function resetFilters() {
    setAgentId("");
    setCategory("ALL");
    setAction("ALL");
    setFrom("");
    setTo("");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-background p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <FilterIcon className="size-4" /> Filters
        </div>
        <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_auto]">
          <select
            value={agentId}
            onChange={(event) => {
              setAgentId(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="">All agents</option>
            {agents?.results?.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name} · {agent.role.replaceAll("_", " ")}
              </option>
            ))}
          </select>
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="ALL">All categories</option>
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={action}
            onChange={(event) => {
              setAction(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="ALL">All actions</option>
            {ACTIONS.map((item) => (
              <option key={item} value={item}>
                {item.replaceAll("_", " ")}
              </option>
            ))}
          </select>
          <Input
            type="date"
            value={from}
            onChange={(event) => {
              setFrom(event.target.value);
              setPage(1);
            }}
            aria-label="From date"
          />
          <Input
            type="date"
            value={to}
            onChange={(event) => {
              setTo(event.target.value);
              setPage(1);
            }}
            aria-label="To date"
          />
          <button
            onClick={resetFilters}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border px-3 text-sm text-muted-foreground hover:bg-muted"
          >
            <XCircleIcon className="size-4" /> Reset
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="font-semibold">Agent activity stream</h2>
            <p className="text-sm text-muted-foreground">
              {data?.totalResults ?? 0} recorded business activities
            </p>
          </div>
          {isFetching ? (
            <span className="text-xs text-muted-foreground">Updating…</span>
          ) : null}
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        ) : data?.results?.length ? (
          <div className="divide-y">
            {data.results.map((item: AgentActivity) => {
              const agent =
                typeof item.agent === "string" ? item.agent : item.agent?.name;
              return (
                <div
                  key={item.id}
                  className="grid gap-3 px-5 py-4 md:grid-cols-[auto_1fr_auto] md:items-center"
                >
                  <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                    <ActivityIcon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      <span>{agent ?? "Unknown agent"}</span>
                      <span className="mx-2 text-muted-foreground">·</span>
                      <span className="font-normal text-muted-foreground">
                        {item.description}
                      </span>
                    </p>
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
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
            <ActivityIcon className="size-8 text-muted-foreground" />
            <p className="font-medium">No activities match these filters</p>
            <p className="text-sm text-muted-foreground">
              Agent logins, user management and booking actions will appear here.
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
    </div>
  );
}
