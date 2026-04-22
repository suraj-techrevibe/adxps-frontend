"use client";

import Link from "next/link";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { User } from "@workspace/types/user";
import { userRoles as defaultRoles } from "@/constants/user/user-roles";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useUpdateUserRoleByIdMutation } from "@/store/api/user-api";
import { useGetRolesQuery } from "@/store/api/role-api";

interface UserTableRowActionsProps {
  row: Row<User>;
}

export function UserTableRowActions({ row }: UserTableRowActionsProps) {
  const profile = useAppSelector((state) => state.profile.info);

  const [updateUserRole] = useUpdateUserRoleByIdMutation();
  const { data: rolesData } = useGetRolesQuery("limit=100");
  
  const roles = rolesData?.results?.map((r: any) => ({ label: r.name, value: r.name })) || defaultRoles;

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

  return (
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

        <DropdownMenuLabel>Change Role</DropdownMenuLabel>
        <DropdownMenuGroup>
          {roles.map((role: any) => {
            return (
              <DropdownMenuCheckboxItem
                key={role.value}
                checked={row.original.role === role.value}
                onCheckedChange={(value) =>
                  value && handleChangeUserRole(role.value)
                }
                disabled={profile?.id === row.original.id}
              >
                {role.label}
              </DropdownMenuCheckboxItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
