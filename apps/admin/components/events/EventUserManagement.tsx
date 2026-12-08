"use client";

import { useState } from "react";
import { User } from "@workspace/types/user";
import { Input } from "@workspace/ui/components/input";
import { useGetUsersQuery } from "@/store/api/user-api";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import {
  useGetEventManagementUsersQuery,
  useAssignUserToEventMutation,
  useRemoveUserFromEventMutation,
} from "@/store/api/event-api";
import { EventRoleKey, EVENT_ROLE_LABELS } from "@workspace/types/event";

interface EventUserManagementProps {
  eventId: string;
}

export function EventUserManagement({ eventId }: EventUserManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedRole, setSelectedRole] = useState<EventRoleKey | "">("");
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);

  const { data: managementUsers = [], refetch: refetchManagementUsers } =
    useGetEventManagementUsersQuery(eventId);
  const { data: usersData } = useGetUsersQuery(
    `limit=100&keywords=${searchQuery}`,
  );

  const [assignUserToEvent] = useAssignUserToEventMutation();
  const [removeUserFromEvent] = useRemoveUserFromEventMutation();

  const availableRoles = Object.values(EventRoleKey).filter(
    (role) => role !== EventRoleKey.OWNER,
  );

  const users = usersData?.results || [];
  const filteredUsers = users.filter(
    (user: User) =>
      !managementUsers.some((m) => m.userId === user.id) &&
      (user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const handleAssignUser = async () => {
    if (!selectedUserId || !selectedRole) {
      toast.error("Please select a user and role");
      return;
    }

    try {
      await assignUserToEvent({
        eventId,
        userId: selectedUserId,
        role: selectedRole,
      });
      toast.success("User assigned successfully");
      setIsAssignDialogOpen(false);
      setSelectedUserId("");
      setSelectedRole("");
      refetchManagementUsers();
    } catch {
      toast.error("Failed to assign user");
    }
  };

  const handleRemoveUser = async (userId: string) => {
    try {
      await removeUserFromEvent({
        eventId,
        userId,
      });
      toast.success("User removed successfully");
      refetchManagementUsers();
    } catch {
      toast.error("Failed to remove user");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Event Management Users</h3>
        <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add User</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Assign User to Event</DialogTitle>
              <DialogDescription>
                Select a user and assign them a role for this event.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search Users</label>
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select User</label>
                <Select
                  value={selectedUserId}
                  onValueChange={setSelectedUserId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a user" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredUsers.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name} - {user.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Role</label>
                <Select
                  value={selectedRole}
                  onValueChange={(value) =>
                    setSelectedRole(value as EventRoleKey)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRoles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {EVENT_ROLE_LABELS[role as EventRoleKey]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleAssignUser}
                disabled={!selectedUserId || !selectedRole}
              >
                Assign User
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Assigned At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {managementUsers.map((managementUser) => {
              const user =
                typeof managementUser.userId === "object" &&
                managementUser.userId !== null
                  ? (managementUser.userId as {
                      id?: string;
                      name?: string;
                      email?: string;
                    })
                  : managementUser.user;
              const userId = user?.id ?? String(managementUser.userId);
              return (
              <TableRow key={userId}>
                <TableCell className="font-medium">
                  {user?.name}
                </TableCell>
                <TableCell>{user?.email}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {managementUser?.role}
                  </span>
                </TableCell>
                <TableCell>
                  {new Date(managementUser?.assignedAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemoveUser(userId)}
                  >
                    Remove
                  </Button>
                </TableCell>
              </TableRow>
              );
            })}
            {managementUsers.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  No management users assigned to this event
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
