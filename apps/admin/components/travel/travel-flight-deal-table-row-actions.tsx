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

import {
  TravelFlightDeal,
  TravelFlightDealStatusEnum,
} from "@workspace/types/travel";
import {
  useChangeTravelFlightDealStatusMutation,
  useDeleteTravelFlightDealMutation,
} from "@/store/api/travel-api";

interface TravelFlightDealRowActionsProps {
  row: Row<TravelFlightDeal>;
}

export function TravelFlightDealTableRowActions({
  row,
}: TravelFlightDealRowActionsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [changeFlightDealStatus] = useChangeTravelFlightDealStatusMutation();
  const [deleteFlightDeal, { isLoading: deleting }] = useDeleteTravelFlightDealMutation();

  async function handleDelete() {
    try {
      await deleteFlightDeal(row.original.id).unwrap();
      toast.success("Flight deal deleted");
    } catch {
      toast.error("Failed to delete flight deal");
    }
  }

  async function handleChangeFlightDealStatus(
    status: TravelFlightDealStatusEnum
  ) {
    try {
      await changeFlightDealStatus({
        id: row.original.id,
        body: {
          status,
        },
      }).unwrap();
    } catch {
      let errorMessage = "Failed to change status";

      if (status === TravelFlightDealStatusEnum.PUBLISHED) {
        errorMessage = "Failed to publish flight deal";
      } else if (status === TravelFlightDealStatusEnum.ARCHIVED) {
        errorMessage = "Failed to archive flight deal";
      }

      toast.error(errorMessage);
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
          href={`/travel-flight-deals/${row.original.id}/edit`}
          prefetch={false}
        >
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        {row.original.status === TravelFlightDealStatusEnum.PUBLISHED ? (
          <DropdownMenuItem
            onClick={() =>
              handleChangeFlightDealStatus(TravelFlightDealStatusEnum.ARCHIVED)
            }
          >
            Archive
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() =>
              handleChangeFlightDealStatus(TravelFlightDealStatusEnum.PUBLISHED)
            }
          >
            Publish
          </DropdownMenuItem>
          )}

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
            <AlertDialogTitle>Delete Flight Deal</AlertDialogTitle>
            <AlertDialogDescription>
              Delete this flight deal? This will soft-delete it from the system.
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
