"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ActivityIcon,
  ArrowLeftIcon,
  Loader2Icon,
  MailPlusIcon,
  SearchIcon,
  UsersIcon,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { ClientActivityKindEnum } from "@workspace/types/user";

import { PermissionGate } from "@/components/shared/permission-gate";
import {
  useGetMyClientActivityQuery,
  useGetMyClientQuery,
  useGetMyClientsQuery,
} from "@/store/api/agent-api";

function formatDate(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

/** Invite entry point — the form itself is shared with the users area. */
function InviteClientButton() {
  return (
    <PermissionGate permission="INVITE_CLIENTS">
      <Button asChild>
        <Link href="/my-clients/invite">
          <MailPlusIcon className="mr-2 size-4" /> Invite client
        </Link>
      </Button>
    </PermissionGate>
  );
}

export function MyClients() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetMyClientsQuery({
    search: query || undefined,
    page,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">My clients</h1>
          <p className="text-sm text-muted-foreground">
            Only the people you invited — and only what they do across the
            platform.
          </p>
        </div>
        <InviteClientButton />
      </div>

      <div className="rounded-xl border bg-background p-4 shadow-sm">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setQuery(search.trim());
            setPage(1);
          }}
          className="flex gap-3"
        >
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or phone"
              className="pl-9"
              aria-label="Search clients"
            />
          </div>
          <Button type="submit" variant="outline">
            Search
          </Button>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="font-semibold">Clients</h2>
            <p className="text-sm text-muted-foreground">
              {data?.totalResults ?? 0} total
              {isFetching ? " · updating…" : ""}
            </p>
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
            {data.results.map((client) => (
              <Link
                key={client.id}
                href={`/my-clients/${client.id}`}
                className="grid gap-3 px-5 py-4 hover:bg-muted/50 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                    {client.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {client.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {client.email}
                      {client.phone ? ` · ${client.phone}` : ""}
                    </p>
                  </div>
                </div>

                <div className="text-sm md:text-right">
                  <p className="font-medium">{client.recordCount} records</p>
                  <p className="text-xs text-muted-foreground">
                    Last active {formatDate(client.lastActivityAt)}
                  </p>
                </div>

                <div className="md:text-right">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      client.isEmailVerified
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {client.isEmailVerified ? "Active" : "Invited"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
            <UsersIcon className="size-8 text-muted-foreground" />
            <p className="font-medium">
              {query ? "No clients match your search" : "No clients yet"}
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              {query
                ? "Try a different name, email or phone number."
                : "Invite a client and every booking, inquiry, filing and contribution they make will show up here."}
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

const KIND_OPTIONS = [
  { value: "", label: "All types" },
  ...Object.values(ClientActivityKindEnum).map((value) => ({
    value,
    label: value.charAt(0) + value.slice(1).toLowerCase(),
  })),
];

export function MyClientDetail({ clientId }: { clientId: string }) {
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useGetMyClientQuery({
    clientId,
    params: { page, limit: 20 },
  });
  const { data: filtered, isLoading: filterLoading } =
    useGetMyClientActivityQuery(
      { kind: (kind || undefined) as never, page, limit: 20 },
      { skip: !kind }
    );

  const activity = kind ? filtered : data?.activity;
  const counts = data?.counts;
  const client = data?.client;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="rounded-xl border bg-background p-10 text-center">
        <p className="font-medium">Client not found</p>
        <p className="text-sm text-muted-foreground">
          This person may not be one of your clients.
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/my-clients">
            <ArrowLeftIcon className="mr-2 size-4" /> Back to my clients
          </Link>
        </Button>
      </div>
    );
  }

  const rows = activity?.results ?? [];
  const loading = kind ? filterLoading : isLoading;

  return (
    <div className="space-y-6">
      <Button asChild variant="outline" size="sm">
        <Link href="/my-clients">
          <ArrowLeftIcon className="mr-2 size-4" /> My clients
        </Link>
      </Button>

      <div className="rounded-xl border bg-background p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
              {client.name?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-semibold">{client.name}</h1>
              <p className="text-sm text-muted-foreground">{client.email}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {client.phone || "No phone"} · joined{" "}
                {formatDate(client.createdAt)}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
              client.isEmailVerified
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {client.isEmailVerified ? "Active" : "Invited"}
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-background p-4">
          <p className="text-xs uppercase text-muted-foreground">Total records</p>
          <p className="mt-2 text-2xl font-semibold">{counts?.total ?? 0}</p>
        </div>
        <div className="rounded-xl border bg-background p-4">
          <p className="text-xs uppercase text-muted-foreground">Today</p>
          <p className="mt-2 text-2xl font-semibold">{counts?.today ?? 0}</p>
        </div>
        <div className="rounded-xl border bg-background p-4">
          <p className="text-xs uppercase text-muted-foreground">Last activity</p>
          <p className="mt-2 text-sm font-medium">
            {formatDate(counts?.lastActivityAt)}
          </p>
        </div>
        <div className="rounded-xl border bg-background p-4">
          <p className="text-xs uppercase text-muted-foreground">Bookings</p>
          <p className="mt-2 text-2xl font-semibold">
            {counts?.byKind?.[ClientActivityKindEnum.BOOKING] ?? 0}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
          <div>
            <h2 className="font-semibold">Activity</h2>
            <p className="text-sm text-muted-foreground">
              {activity?.totalResults ?? 0} records
            </p>
          </div>
          <select
            value={kind}
            onChange={(event) => {
              setKind(event.target.value);
              setPage(1);
            }}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label="Filter by type"
          >
            {KIND_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        ) : rows.length ? (
          <div className="divide-y">
            {rows.map((item) => (
              <div
                key={`${item.source}-${item.id}`}
                className="grid gap-3 px-5 py-4 md:grid-cols-[auto_1fr_auto] md:items-center"
              >
                <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                  <ActivityIcon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.label}
                    {item.status ? ` · ${item.status}` : ""}
                    {item.module ? ` · ${item.module}` : ""}
                    {item.amount != null
                      ? ` · ${item.amount} ${item.currency ?? ""}`
                      : ""}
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
            <p className="font-medium">Nothing here yet</p>
            <p className="text-sm text-muted-foreground">
              {kind
                ? "No records of this type from this client."
                : "This client hasn't done anything on the platform yet."}
            </p>
          </div>
        )}

        {!!activity?.totalPages && activity.totalPages > 1 ? (
          <div className="flex items-center justify-between border-t px-5 py-3 text-sm">
            <span className="text-muted-foreground">
              Page {activity.page} of {activity.totalPages}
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
                disabled={page >= activity.totalPages}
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
