"use client";

import { useState } from "react";
import { useGetMyClientsQuery, useInviteMyClientMutation } from "@/store/api/user-api";

export function AgentClients() {
  const { data, isLoading } = useGetMyClientsQuery();
  const [invite, { isLoading: inviting }] = useInviteMyClientMutation();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const clients = data?.results ?? [];

  if (isLoading) return <div className="rounded-xl border bg-white p-6 text-sm text-gray-500">Loading your clients...</div>;

  return (
    <div className="space-y-5 rounded-xl border bg-white p-6">
      <div>
        <h2 className="text-base font-semibold text-gray-900">My Clients</h2>
        <p className="text-sm text-gray-500">Invite clients and review the activity completed through ADXPS.</p>
      </div>
      <form className="grid gap-3 md:grid-cols-4" onSubmit={async (event) => {
        event.preventDefault();
        await invite(form).unwrap();
        setForm({ name: "", email: "", phone: "" });
      }}>
        {(["name", "email", "phone"] as const).map((field) => (
          <input key={field} required value={form[field]} type={field === "email" ? "email" : "text"} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} onChange={(e) => setForm({ ...form, [field]: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
        ))}
        <button disabled={inviting} className="h-10 rounded-lg bg-amber-400 px-4 text-sm font-semibold text-white disabled:opacity-50">{inviting ? "Sending..." : "Invite client"}</button>
      </form>
      <div className="divide-y rounded-lg border">
        {clients.length === 0 ? <p className="p-4 text-sm text-gray-500">No clients yet.</p> : clients.map((client: any) => (
          <div key={client.id} className="flex items-center justify-between gap-4 p-4">
            <div><p className="font-medium text-gray-900">{client.name}</p><p className="text-sm text-gray-500">{client.email}</p></div>
            <a href={`/clients/${client.id}/activities`} className="text-sm font-semibold text-amber-600 hover:text-amber-700">View activities</a>
          </div>
        ))}
      </div>
    </div>
  );
}
