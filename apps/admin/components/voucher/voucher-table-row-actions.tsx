"use client";

import Link from "next/link";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { Voucher } from "@workspace/types/voucher";
import { useAppSelector } from "@/hooks/use-app-selector";
import { voucherStatuses } from "@/constants/voucher/voucher-statuses";
import { useChangeVoucherStatusByIdMutation } from "@/store/api/voucher-api";

interface VoucherTableRowActionsProps {
  row: Row<Voucher>;
}

export function VoucherTableRowActions({ row }: VoucherTableRowActionsProps) {
  const profile = useAppSelector((state) => state.profile.info);

  const [changeVoucherStatus] = useChangeVoucherStatusByIdMutation();

  async function handleChangeVoucherStatus(status: string) {
    try {
      const payload = {
        id: row.original.id,
        body: {
          status,
        },
      };
      await changeVoucherStatus(payload).unwrap();
      toast.success("Change status successfully");
    } catch {
      toast.error("Failed to change status");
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
        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
        <DropdownMenuGroup>
          {voucherStatuses.map((item) => {
            return (
              <DropdownMenuCheckboxItem
                key={item.value}
                checked={row.original.status === item.value}
                onCheckedChange={(value) =>
                  value && handleChangeVoucherStatus(item.value)
                }
                disabled={profile?.id === row.original.id}
              >
                {item.label}
              </DropdownMenuCheckboxItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
