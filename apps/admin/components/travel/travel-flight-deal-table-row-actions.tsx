"use client";

import Link from "next/link";
import { EllipsisIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import {
  TravelFlightDeal,
  TravelFlightDealStatusEnum,
} from "@workspace/types/travel";
import { useChangeTravelFlightDealStatusMutation } from "@/store/api/travel-api";

interface TravelFlightDealRowActionsProps {
  row: Row<TravelFlightDeal>;
}

export function TravelFlightDealTableRowActions({
  row,
}: TravelFlightDealRowActionsProps) {
  const [changeFlightDealStatus] = useChangeTravelFlightDealStatusMutation();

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
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
