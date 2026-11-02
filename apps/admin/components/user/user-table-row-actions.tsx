"use client";

import { useState } from "react";
import Link from "next/link";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon, MailIcon, RotateCwIcon, Trash2Icon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { User } from "@workspace/types/user";
import { userRoles as defaultRoles } from "@/constants/user/user-roles";
import { useAppSelector } from "@/hooks/use-app-selector";
import {
  useUpdateUserRoleByIdMutation,
  useDeleteUserMutation,
  useResendUserInvitationMutation,
  useRevokeUserInvitationMutation,
} from "@/store/api/user-api";
import { useGetRolesQuery } from "@/store/api/role-api";
import { PermissionGate } from "@/components/shared/permission-gate";

interface UserTableRowActionsProps {
  row: Row<User>;
}

export function UserTableRowActions({ row }: UserTableRowActionsProps) {
  const profile = useAppSelector((state) => state.profile.info);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [updateUserRole] = useUpdateUserRoleByIdMutation();
  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();
  const [resendInvitation, { isLoading: resending }] = useResendUserInvitationMutation();
  const [revokeInvitation, { isLoading: revoking }] = useRevokeUserInvitationMutation();
  const [revokeInvitationDialogOpen, setRevokeInvitationDialogOpen] = useState(false);
  const { data: rolesData } = useGetRolesQuery("limit=100");
  
  const roles = rolesData?.results?.map((r: any) => ({ label: r.name, value: r.name })) || defaultRoles;

  async function handleDeleteUser() {
    try {
      await deleteUser(row.original.id).unwrap();
      toast.success("User deleted");
    } catch {
      toast.error("Failed to delete user");
    }
  }

  async function handleChangeUserRole(role: string) {
    try {
      const payload = {
        id: row.original.id,
        body: {
          role,
        },
      };
      await updateUserRole(payload).unwrap();
      toast.success("Change user role successfully");
    } catch {
      toast.error("Failed to change role");
    }
  }

  async function handleChangeAgent() {
    try {
      await updateUserRole({ id: row.original.id, body: { role: row.original.role, isAgent: !row.original.isAgent } }).unwrap();
      toast.success(row.original.isAgent ? "Agent access removed" : "Agent access granted");
    } catch { toast.error("Failed to update agent access"); }
  }

  async function handleResendInvitation() {
    try {
      await resendInvitation(row.original.id).unwrap();
      toast.success("Invitation resent");
    } catch {
      toast.error("Failed to resend invitation");
    }
  }

  async function handleRevokeInvitation() {
    try {
      await revokeInvitation(row.original.id).unwrap();
      setRevokeInvitationDialogOpen(false);
      toast.success("Invitation revoked");
    } catch {
      toast.error("Failed to revoke invitation");
    }
  }

  const isSelf = profile?.id === row.original.id;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
          >
            <EllipsisIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem onSelect={handleChangeAgent}>{row.original.isAgent ? "Remove agent access" : "Make agent"}</DropdownMenuItem>
          <Link href={`/users/${row.original.id}`} prefetch={false}>
            <DropdownMenuItem>View</DropdownMenuItem>
          </Link>

          <PermissionGate permission="MANAGE_USERS">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger disabled={isSelf}>Change Role</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {roles.map((role: any) => (
                  <DropdownMenuCheckboxItem
                    key={role.value}
                    checked={row.original.role === role.value}
                    onCheckedChange={(value) => value && handleChangeUserRole(role.value)}
                  >
                    {role.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </PermissionGate>

          {row.original.invitationStatus === "PENDING" && (
            <PermissionGate permission="MANAGE_USERS">
              <DropdownMenuItem disabled={resending} onSelect={handleResendInvitation}>
                <RotateCwIcon className="mr-2 h-4 w-4" />Resend invitation
              </DropdownMenuItem>
              <DropdownMenuItem disabled={revoking} onSelect={() => setRevokeInvitationDialogOpen(true)}>
                <MailIcon className="mr-2 h-4 w-4" />Revoke invitation
              </DropdownMenuItem>
            </PermissionGate>
          )}

          <DropdownMenuSeparator />
          <PermissionGate permission="MANAGE_USERS">
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              disabled={isSelf || deleting}
              onSelect={(e) => { e.preventDefault(); setDeleteDialogOpen(true); }}
            >
              <Trash2Icon className="mr-2 h-4 w-4" />Delete User
            </DropdownMenuItem>
          </PermissionGate>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Delete <strong>{row.original.name}</strong>? This will soft-delete their account and they will no longer be able to log in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteUser}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={revokeInvitationDialogOpen} onOpenChange={setRevokeInvitationDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke invitation?</AlertDialogTitle>
            <AlertDialogDescription>
              {row.original.name} will no longer be able to use the current password setup link.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleRevokeInvitation} disabled={revoking}>Revoke invitation</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
