"use client";

import Link from "next/link";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Button } from "@workspace/ui/components/button";

interface RoleTableRowActionsProps<TData> {
  row: Row<TData>;
  editPath?: string;
}

export function RoleTableRowActions<TData>({
  row,
  editPath,
}: RoleTableRowActionsProps<TData>) {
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
        {editPath && (
          <Link href={editPath} prefetch={false}>
            <DropdownMenuItem>Edit</DropdownMenuItem>
          </Link>
        )}
        {/* We can add delete action here later if needed */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
