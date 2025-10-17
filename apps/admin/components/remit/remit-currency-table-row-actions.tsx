"use client";

import Link from "next/link";
import { EllipsisIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { useDeleteRemitCurrencyMutation } from "@/store/api/remit-api";

interface RemitCurrencyTableRowActionsProps {
  rowId: string;
}

export function RemitCurrencyTableRowActions({
  rowId,
}: RemitCurrencyTableRowActionsProps) {
  const [deleteRemitCurrency] = useDeleteRemitCurrencyMutation();

  async function handleDeleteRemitCurrency() {
    try {
      await deleteRemitCurrency(rowId).unwrap();
      toast.success("Delete currency successfully");
    } catch {
      toast.error("Failed to delete currency");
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
        <Link href={`/currencies/${rowId}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        <DropdownMenuItem onClick={handleDeleteRemitCurrency}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
