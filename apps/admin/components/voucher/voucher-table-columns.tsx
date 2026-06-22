"use client";

import React from "react";
import { format } from "date-fns";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";
import { VoucherTableRowActions } from "@/components/voucher/voucher-table-row-actions";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import { cn } from "@workspace/ui/lib/utils";
import { ModifiedVoucher, VoucherStatusEnum } from "@workspace/types/voucher";
import { voucherStatuses } from "@/constants/voucher/voucher-statuses";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { voucherColumnHeaderMaps } from "@/constants/voucher/voucher-column-headers";
import { useChangeVoucherStatusByIdMutation } from "@/store/api/voucher-api";

const columnHelper = createColumnHelper<ModifiedVoucher>();

const voucherStatusTransitions: Partial<Record<VoucherStatusEnum, VoucherStatusEnum[]>> = {
  [VoucherStatusEnum.ACTIVE]: [VoucherStatusEnum.REVOKED],
  [VoucherStatusEnum.USED]: [],
  [VoucherStatusEnum.EXPIRED]: [],
  [VoucherStatusEnum.REVOKED]: [],
};

function VoucherStatusCell({ row }: { row: Row<ModifiedVoucher> }) {
  const [changeStatus, { isLoading }] = useChangeVoucherStatusByIdMutation();

  const currentStatus = row.original.status;
  const statusOption = voucherStatuses.find((s) => s.value === currentStatus);
  const allowedTransitions = voucherStatusTransitions[currentStatus] ?? [];

  async function handleStatusChange(status: VoucherStatusEnum) {
    try {
      await changeStatus({
        id: row.original.id,
        body: { status },
      }).unwrap();
      toast.success("Voucher status updated");
    } catch {
      toast.error("Failed to update voucher status");
    }
  }

  if (allowedTransitions.length === 0) {
    return (
      <Badge variant="outline" className={cn(statusOption?.className)}>
        {statusOption?.label ?? "-"}
      </Badge>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <span>
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? <Spinner className="size-3" /> : statusOption?.label}
          </Badge>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedTransitions.map((status) => {
          const option = voucherStatuses.find((s) => s.value === status);
          return (
            <DropdownMenuItem key={status} onClick={() => handleStatusChange(status)}>
              {option?.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const voucherTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const { pageIndex, pageSize } = info.table.getState().pagination;
      const rowIndex = pageIndex * pageSize + info.row.index + 1;

      return (
        <div className="max-w-14">{rowIndex.toString().padStart(2, "0")}</div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("code", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("amount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">
          {`${getCurrencySymbol(info.row.original.currency)}${info.getValue()}`}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("pointsUsed", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("user", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue().email}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => <VoucherStatusCell row={info.row} />,
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("expiresAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <VoucherTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
