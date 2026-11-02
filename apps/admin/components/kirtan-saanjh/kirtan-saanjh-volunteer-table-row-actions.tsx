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
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { KirtanSaanjhVolunteer } from "@workspace/types/kirtan-saanjh";
import { useDeleteKirtanSaanjhVolunteerMutation } from "@/store/api/kirtan-saanjh-api";

interface KirtanSaanjhVolunteerRowActionsProps {
  row: Row<KirtanSaanjhVolunteer>;
}

export function KirtanSaanjhVolunteerTableRowActions({
  row,
}: KirtanSaanjhVolunteerRowActionsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteVolunteer, { isLoading: deleting }] = useDeleteKirtanSaanjhVolunteerMutation();

  async function handleDelete() {
    try {
      await deleteVolunteer(row.original.id).unwrap();
      toast.success("Volunteer deleted successfully");
    } catch {
      toast.error("Failed to delete volunteer");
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
        <Link
          href={`/kirtan-saanjh/volunteers/${row.original.id}`}
          prefetch={false}
        >
          <DropdownMenuItem>View Details</DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          disabled={deleting}
          onSelect={(e) => { e.preventDefault(); setDeleteDialogOpen(true); }}
        >
          <Trash2Icon className="size-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Volunteer</AlertDialogTitle>
          <AlertDialogDescription>
            Delete this volunteer? This will soft-delete them from the system.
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
