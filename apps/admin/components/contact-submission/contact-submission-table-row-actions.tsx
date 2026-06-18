"use client";

import React from "react";
import Link from "next/link";
import { EllipsisIcon, ExternalLinkIcon, Trash2Icon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@workspace/ui/components/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { ContactSubmission } from "@workspace/types/inquiry";
import { useDeleteContactSubmissionMutation } from "@/store/api/contact-submission-api";

interface ContactSubmissionTableRowActionsProps {
  row: Row<ContactSubmission>;
}

export function ContactSubmissionTableRowActions({
  row,
}: ContactSubmissionTableRowActionsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [deleteSubmission, { isLoading: isDeleting }] =
    useDeleteContactSubmissionMutation();

  async function handleDelete() {
    try {
      await deleteSubmission(row.original.id).unwrap();
      setDeleteDialogOpen(false);
      toast.success("Contact submission deleted successfully");
    } catch {
      toast.error("Failed to delete contact submission");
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
            href={`/contact-submissions/${row.original.id}`}
            prefetch={false}
          >
            <DropdownMenuItem>
              <ExternalLinkIcon className="size-4 mr-2" />
              View
            </DropdownMenuItem>
          </Link>
          <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)}>
            <Trash2Icon className="size-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              contact submission from{" "}
              <strong>
                {row.original.firstName} {row.original.lastName}
              </strong>
              .
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
