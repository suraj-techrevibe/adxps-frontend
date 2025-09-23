"use client";

import { toast } from "sonner";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon } from "lucide-react";

import { User } from "@/types/user";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { userRoles } from "@/constants/user/user-roles";
import { useUpdateUserMutation } from "@/store/api/userApi";

interface UserTableRowActionsProps {
  row: Row<User>;
}

export function UserTableRowActions({ row }: UserTableRowActionsProps) {
  const [updateUser] = useUpdateUserMutation();

  async function handleChangeUserRole(role: string) {
    try {
      const payload = {
        id: row.original.id,
        body: {
          role,
        },
      };
      await updateUser(payload).unwrap();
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
        <DropdownMenuLabel>Change Role</DropdownMenuLabel>
        <DropdownMenuGroup>
          {userRoles.map((role) => {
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
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
