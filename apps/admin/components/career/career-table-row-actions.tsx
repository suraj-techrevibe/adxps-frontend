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

import { Career, CareerStatusEnum } from "@workspace/types/career";
import { useChangeCareerStatusMutation } from "@/store/api/career-api";

interface CareerRowActionsProps {
  row: Row<Career>;
}

export function CareerTableRowActions({ row }: CareerRowActionsProps) {
  const [changeCareerStatus] = useChangeCareerStatusMutation();

  async function handleChangeCareerStatus(status: CareerStatusEnum) {
    try {
      await changeCareerStatus({
        id: row.original.id,
        body: {
          status,
        },
      }).unwrap();
    } catch {
      let errorMessage = "Failed to change status";

      if (status === CareerStatusEnum.PUBLISHED) {
        errorMessage = "Failed to publish career";
      } else if (status === CareerStatusEnum.ARCHIVED) {
        errorMessage = "Failed to archive career";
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
        <Link href={`/careers/${row.original.id}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>

        {row.original.status === CareerStatusEnum.PUBLISHED ? (
          <DropdownMenuItem
            onClick={() => handleChangeCareerStatus(CareerStatusEnum.ARCHIVED)}
          >
            Archive
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() => handleChangeCareerStatus(CareerStatusEnum.PUBLISHED)}
          >
            Publish
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
