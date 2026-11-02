"use client";

import { useState } from "react";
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

import { ModifiedLoyaltyTransaction } from "@workspace/types/loyalty";
import { useDeleteLoyaltyTransactionMutation } from "@/store/api/loyalty-api";

interface LoyaltyTransactionTableRowActionsProps {
  row: Row<ModifiedLoyaltyTransaction>;
}

export function LoyaltyTransactionTableRowActions({
  row,
}: LoyaltyTransactionTableRowActionsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTransaction, { isLoading: deleting }] = useDeleteLoyaltyTransactionMutation();

  async function handleDelete() {
    try {
      await deleteTransaction(row.original.id).unwrap();
      toast.success("Loyalty transaction deleted");
    } catch {
      toast.error("Failed to delete loyalty transaction");
    }
  }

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
      <DropdownMenuContent align="end" className="w-36">
        <Link href={`/users/${row.original.user.id}`} prefetch={false}>
          <DropdownMenuItem>View user info</DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          disabled={deleting}
          onSelect={(e) => { e.preventDefault(); setDeleteDialogOpen(true); }}
        >
          <Trash2Icon className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Loyalty Transaction</AlertDialogTitle>
          <AlertDialogDescription>
            Delete this loyalty transaction? This will soft-delete it from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
