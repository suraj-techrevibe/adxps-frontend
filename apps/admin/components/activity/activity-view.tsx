"use client";

import { useMemo, useState } from "react";
import { Activity, CheckCircle2, Filter, Search, XCircle } from "lucide-react";

import { useGetAuditActivitiesQuery } from "@/store/api/audit-api";

const modules = ["ALL", "USERS", "EVENTS", "TRAVEL", "CONSULT", "TAXATION", "RBAC", "ANALYTICS"];

export function ActivityView() {
  const [scope, setScope] = useState<"all" | "mine">("all");
  const [module, setModule] = useState("ALL");
  const [outcome, setOutcome] = useState("ALL");
  const [action, setAction] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const params = useMemo(() => ({ scope, module: module === "ALL" ? undefined : module, outcome: outcome === "ALL" ? undefined : outcome, action: action || undefined, from: from || undefined, to: to || undefined, page, limit: 25 }), [scope, module, outcome, action, from, to, page]);
  const { data, isLoading, isFetching } = useGetAuditActivitiesQuery(params);

  function resetFilters() {
    setScope("all"); setModule("ALL"); setOutcome("ALL"); setAction(""); setFrom(""); setTo(""); setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-medium text-amber-600">OPERATIONS LOG</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Recent activities</h1><p className="mt-1 text-muted-foreground">A traceable record of actions across ADXPS modules.</p></div>
        <div className="flex items-center gap-2 rounded-lg border bg-background p-1"><button onClick={() => { setScope("all"); setPage(1); }} className={`rounded-md px-3 py-2 text-sm ${scope === "all" ? "bg-slate-900 text-white" : "text-muted-foreground"}`}>Everyone</button><button onClick={() => { setScope("mine"); setPage(1); }} className={`rounded-md px-3 py-2 text-sm ${scope === "mine" ? "bg-slate-900 text-white" : "text-muted-foreground"}`}>My activities</button></div>
      </div>

      <div className="rounded-xl border bg-background p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium"><Filter className="size-4" /> Filters</div>
        <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_auto]">
          <label className="relative"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><input value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} placeholder="Search action or endpoint" className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-amber-200" /></label>
          <select value={module} onChange={(e) => { setModule(e.target.value); setPage(1); }} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="ALL">All modules</option>{modules.slice(1).map((item) => <option key={item}>{item}</option>)}</select>
          <select value={outcome} onChange={(e) => { setOutcome(e.target.value); setPage(1); }} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="ALL">All outcomes</option><option value="SUCCESS">Successful</option><option value="FAILURE">Failed</option></select>
          <input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} aria-label="From date" className="h-10 rounded-md border bg-background px-3 text-sm" />
          <input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} aria-label="To date" className="h-10 rounded-md border bg-background px-3 text-sm" />
          <button onClick={resetFilters} className="inline-flex h-10 items-center justify-center gap-2 rounded-md border px-3 text-sm text-muted-foreground hover:bg-muted"><XCircle className="size-4" /> Reset</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold">Activity stream</h2><p className="text-sm text-muted-foreground">{data?.totalResults ?? 0} recorded activities</p></div>{isFetching && <span className="text-xs text-muted-foreground">Updating…</span>}</div>
        {isLoading ? <div className="space-y-3 p-5">{[1, 2, 3, 4].map((item) => <div key={item} className="h-14 animate-pulse rounded-md bg-muted" />)}</div> : data?.results?.length ? <div className="divide-y">{data.results.map((item) => { const actor = typeof item.actor === "string" ? item.actor : item.actor?.name || item.actor?.email || "Unknown user"; return <div key={item.id} className="grid gap-3 px-5 py-4 md:grid-cols-[auto_1fr_auto] md:items-center"><div className={`rounded-full p-2 ${item.outcome === "SUCCESS" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>{item.outcome === "SUCCESS" ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}</div><div><p className="text-sm font-medium"><span className="text-foreground">{actor}</span><span className="mx-2 text-muted-foreground">·</span><span className="font-normal text-muted-foreground">{item.action}</span></p><p className="mt-1 text-xs text-muted-foreground">{item.module} · {item.resourceType || "SYSTEM"}{item.resourceId ? ` · ${item.resourceId}` : ""}</p></div><time className="text-xs text-muted-foreground">{new Date(item.createdAt).toLocaleString()}</time></div>; })}</div> : <div className="flex flex-col items-center gap-2 px-5 py-16 text-center"><Activity className="size-8 text-muted-foreground" /><p className="font-medium">No activities match these filters</p><p className="text-sm text-muted-foreground">Try another module, outcome, or search term.</p></div>}
        {!!data?.totalPages && data.totalPages > 1 && <div className="flex items-center justify-between border-t px-5 py-3 text-sm"><span className="text-muted-foreground">Page {data.page} of {data.totalPages}</span><div className="flex gap-2"><button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-md border px-3 py-1.5 disabled:opacity-40">Previous</button><button disabled={page >= data.totalPages} onClick={() => setPage((value) => value + 1)} className="rounded-md border px-3 py-1.5 disabled:opacity-40">Next</button></div></div>}
      </div>
    </div>
  );
}
