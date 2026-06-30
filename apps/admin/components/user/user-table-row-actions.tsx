"use client";

import { useState } from "react";
import Link from "next/link";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon, Trash2Icon } from "lucide-react";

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
import { useUpdateUserRoleByIdMutation, useDeleteUserMutation } from "@/store/api/user-api";
import { useGetRolesQuery } from "@/store/api/role-api";

interface UserTableRowActionsProps {
  row: Row<User>;
}

export function UserTableRowActions({ row }: UserTableRowActionsProps) {
  const profile = useAppSelector((state) => state.profile.info);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [updateUserRole] = useUpdateUserRoleByIdMutation();
  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();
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
          <Link href={`/users/${row.original.id}`} prefetch={false}>
            <DropdownMenuItem>View</DropdownMenuItem>
          </Link>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger disabled={isSelf}>
              Change Role
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {roles.map((role: any) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={role.value}
                    checked={row.original.role === role.value}
                    onCheckedChange={(value) =>
                      value && handleChangeUserRole(role.value)
                    }
                  >
                    {role.label}
                  </DropdownMenuCheckboxItem>
                );
              })}
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            disabled={isSelf || deleting}
            onSelect={(e) => { e.preventDefault(); setDeleteDialogOpen(true); }}
          >
            <Trash2Icon className="mr-2 h-4 w-4" />
            Delete User
          </DropdownMenuItem>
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
    </>
  );
}
