"use client";

import { useMemo, useState } from "react";
import {
  EventPermission,
  EventRoleKey,
  EVENT_ROLE_LABELS,
} from "@workspace/types/event";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { toast } from "@workspace/ui/components/sonner";
import {
  useGetEventManagementUsersQuery,
  useGetEventAccessQuery,
  useInviteUserToEventMutation,
  useRemoveUserFromEventMutation,
} from "@/store/api/eventApi";

export function EventTeam({ eventId }: { eventId: string }) {
  const { data: members = [], isLoading } =
    useGetEventManagementUsersQuery(eventId);
  const { data: access, isLoading: isAccessLoading } =
    useGetEventAccessQuery(eventId);
  const [invite] = useInviteUserToEventMutation();
  const [remove] = useRemoveUserFromEventMutation();
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<EventRoleKey>(EventRoleKey.MANAGER);

  async function inviteMember() {
    try {
      await invite({ eventId, email, role }).unwrap();
      setEmail("");
      toast.success("Team member added");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message ?? "Unable to add team member");
    }
  }

  async function removeMember(userId: string) {
    try {
      await remove({ eventId, userId }).unwrap();
      toast.success("Team member removed");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message ?? "Unable to remove team member");
    }
  }

  const assignableRoles = Object.values(EventRoleKey).filter(
    (value) => value !== EventRoleKey.OWNER,
  );
  const canManageMembers =
    access?.permissions.includes(EventPermission.MANAGE_MEMBERS) ?? false;
  const filteredMembers = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return members;
    return members.filter((member) => {
      const user =
        typeof member.userId === "object" ? member.userId : member.user;
      return [user?.name, user?.email, member.role]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(value);
    });
  }, [members, search]);

  if (isAccessLoading) {
    return <p className="text-sm text-muted-foreground">Loading access…</p>;
  }

  if (!canManageMembers) {
    return (
      <div className="rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Team & Access</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your event role does not include permission to manage team access.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Team & Access</h2>
        <p className="text-sm text-muted-foreground">
          Give existing ADXPS users a predefined role for this event.
        </p>
      </div>
      <div className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_220px_auto] md:items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium">User email</label>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="user@example.com"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Role</label>
          <Select
            value={role}
            onValueChange={(value) => setRole(value as EventRoleKey)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {assignableRoles.map((value) => (
                <SelectItem key={value} value={value}>
                  {EVENT_ROLE_LABELS[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={inviteMember} disabled={!email || !role}>
          Add to event
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Members", members.length],
          [
            "Managers",
            members.filter((member) => member.role === EventRoleKey.MANAGER)
              .length,
          ],
          ["Visible results", filteredMembers.length],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <div className="flex min-h-10 items-center gap-2 rounded-md border px-3 sm:max-w-sm">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search team members…"
          />
        </div>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left">
                <th className="p-3">Member</th>
                <th className="p-3">Role</th>
                <th className="p-3">Assigned</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td className="p-4" colSpan={4}>
                    Loading team…
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => {
                  const populatedUser =
                    typeof member.userId === "object"
                      ? member.userId
                      : member.user;
                  const memberId =
                    typeof member.userId === "object" && member.userId !== null
                      ? (member.userId as { id?: string }).id ?? ""
                      : member.userId;
                  return (
                    <tr key={memberId} className="border-t">
                      <td className="p-3">
                        {populatedUser?.name ??
                          populatedUser?.email ??
                          memberId}
                      </td>
                      <td className="p-3">{EVENT_ROLE_LABELS[member.role]}</td>
                      <td className="p-3">
                        {new Date(member.assignedAt).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-right">
                        {member.role !== EventRoleKey.OWNER && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeMember(memberId)}
                          >
                            Remove
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
              {!isLoading && filteredMembers.length === 0 && (
                <tr>
                  <td className="p-4 text-muted-foreground" colSpan={4}>
                    {search
                      ? "No team members match your search."
                      : "No additional team members yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
