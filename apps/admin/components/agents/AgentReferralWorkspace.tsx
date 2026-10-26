"use client";

import { useState } from "react";
import { Mail, UserPlus } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { useCreateReferralMutation, useGetMyReferralsQuery } from "@/store/api/agent-api";

export function AgentReferralWorkspace() {
  const [source, setSource] = useState<"FORM" | "INVITE">("FORM");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const { data, isLoading } = useGetMyReferralsQuery({});
  const [createReferral, { isLoading: isSaving }] = useCreateReferralMutation();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    try {
      await createReferral({ ...form, source }).unwrap();
      toast.success(source === "INVITE" ? "Referral invitation sent" : "Referral added");
      setForm({ name: "", email: "", phone: "" });
    } catch (error: any) {
      toast.error(error?.data?.message || "Unable to save referral");
    }
  }

  const referrals = data?.results ?? [];

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr]">
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-start gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600"><UserPlus className="size-5" /></div>
          <div><h2 className="font-semibold">Bring a user</h2><p className="text-sm text-muted-foreground">Add a referral or send them a signup invitation.</p></div>
        </div>
        <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm">
          <button type="button" onClick={() => setSource("FORM")} className={`rounded-md px-3 py-2 ${source === "FORM" ? "bg-white font-medium shadow-sm" : "text-slate-500"}`}>Add details</button>
          <button type="button" onClick={() => setSource("INVITE")} className={`rounded-md px-3 py-2 ${source === "INVITE" ? "bg-white font-medium shadow-sm" : "text-slate-500"}`}><Mail className="mr-1 inline size-4" />Invite</button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <Input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Button type="submit" disabled={isSaving} className="w-full">{isSaving ? "Saving..." : source === "INVITE" ? "Send invitation" : "Add referral"}</Button>
        </form>
      </div>
      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b p-5"><h2 className="font-semibold">My referrals</h2><p className="text-sm text-muted-foreground">Contacts you brought into your module.</p></div>
        {isLoading ? <p className="p-5 text-sm text-muted-foreground">Loading referrals...</p> : referrals.length === 0 ? <p className="p-5 text-sm text-muted-foreground">No referrals yet.</p> : <div className="divide-y">{referrals.map((referral: any) => <div key={referral.id} className="flex items-center justify-between gap-4 p-4"><div><p className="font-medium">{referral.name}</p><p className="text-sm text-muted-foreground">{referral.email} · {referral.phone}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">{referral.status}</span></div>)}</div>}
      </div>
    </section>
  );
}
