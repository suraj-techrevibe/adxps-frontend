"use client";

import Link from "next/link";
import { EllipsisIcon, Trash2Icon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { KirtanSaanjhPartner } from "@workspace/types/kirtan-saanjh";
import { useDeleteKirtanSaanjhPartnerMutation } from "@/store/api/kirtan-saanjh-api";

interface KirtanSaanjhPartnerRowActionsProps {
  row: Row<KirtanSaanjhPartner>;
}

export function KirtanSaanjhPartnerTableRowActions({
  row,
}: KirtanSaanjhPartnerRowActionsProps) {
  const [deletePartner] = useDeleteKirtanSaanjhPartnerMutation();

  async function handleDelete() {
    try {
      await deletePartner(row.original.id).unwrap();
      toast.success("Partner deleted successfully");
    } catch {
      toast.error("Failed to delete partner");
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
      <DropdownMenuContent align="end" className="w-36">
        <Link
          href={`/kirtan-saanjh/partners/${row.original.id}`}
          prefetch={false}
        >
          <DropdownMenuItem>View Details</DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDelete} className="text-destructive">
          <Trash2Icon className="size-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
