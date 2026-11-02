"use client";

import { useState } from "react";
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
  const [role, setRole] = useState<EventRoleKey>(EventRoleKey.MANAGER);

  async function inviteMember() {
    try {
      await invite({ eventId, email, role }).unwrap();
      setEmail("");
      toast.success("Team member added");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Unable to add team member");
    }
  }

  async function removeMember(userId: string) {
    try {
      await remove({ eventId, userId }).unwrap();
      toast.success("Team member removed");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Unable to remove team member");
    }
  }

  const assignableRoles = Object.values(EventRoleKey).filter(
    (value) => value !== EventRoleKey.OWNER,
  );
  const canManageMembers =
    access?.permissions.includes(EventPermission.MANAGE_MEMBERS) ?? false;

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
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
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
              members.map((member) => {
                const populatedUser =
                  typeof member.userId === "object"
                    ? member.userId
                    : member.user;
                const memberId =
                  typeof member.userId === "object"
                    ? (member.userId as any).id
                    : member.userId;
                return (
                  <tr key={memberId} className="border-t">
                    <td className="p-3">
                      {populatedUser?.name ?? populatedUser?.email ?? memberId}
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
            {!isLoading && members.length === 0 && (
              <tr>
                <td className="p-4 text-muted-foreground" colSpan={4}>
                  No additional team members yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
