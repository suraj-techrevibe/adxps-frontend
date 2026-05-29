"use client";

import React from "react";
import {
  ColumnDef,
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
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

import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import {
  useGetOrganizerRequestsQuery,
  useApproveOrganizerRequestMutation,
  useRejectOrganizerRequestMutation,
} from "@/store/api/event-api";

type OrganizerRequest = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organizationName: string;
  organizationType: string;
  eventsPerYear: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
};

const statusVariant: Record<string, "default" | "outline" | "destructive" | "secondary"> = {
  PENDING: "secondary",
  APPROVED: "default",
  REJECTED: "destructive",
};

function ActionCell({ row }: { row: { original: OrganizerRequest } }) {
  const [approve, { isLoading: approving }] = useApproveOrganizerRequestMutation();
  const [reject, { isLoading: rejecting }] = useRejectOrganizerRequestMutation();

  async function handleApprove() {
    try {
      const result = await approve(row.original.id).unwrap();
      toast.success(result.message ?? "Request approved");
    } catch {
      toast.error("Failed to approve request");
    }
  }

  async function handleReject() {
    try {
      await reject(row.original.id).unwrap();
      toast.success("Request rejected");
    } catch {
      toast.error("Failed to reject request");
    }
  }

  if (row.original.status !== "PENDING") {
    return (
      <Badge variant={statusVariant[row.original.status]}>
        {row.original.status}
      </Badge>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white h-7 px-3 text-xs"
            disabled={approving || rejecting}
          >
            <CheckCircleIcon className="size-3 mr-1" />
            Approve
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Approve Organiser Request</AlertDialogTitle>
            <AlertDialogDescription>
              Approve <strong>{row.original.firstName} {row.original.lastName}</strong>&apos;s application?
              Their account will be upgraded to Event Agent.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleApprove}
              className="bg-green-600 hover:bg-green-700"
            >
              Approve
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            size="sm"
            variant="destructive"
            className="h-7 px-3 text-xs"
            disabled={approving || rejecting}
          >
            <XCircleIcon className="size-3 mr-1" />
            Reject
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Request</AlertDialogTitle>
            <AlertDialogDescription>
              Reject <strong>{row.original.firstName} {row.original.lastName}</strong>&apos;s organiser application? This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReject}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Reject
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

const columns: ColumnDef<OrganizerRequest>[] = [
  {
    accessorFn: (row) => `${row.firstName} ${row.lastName}`,
    id: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "organizationName",
    header: "Organisation",
  },
  {
    accessorKey: "organizationType",
    header: "Type",
    cell: ({ row }) => (
      <span className="capitalize">{row.original.organizationType}</span>
    ),
  },
  {
    accessorKey: "eventsPerYear",
    header: "Events/yr",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={statusVariant[row.original.status]}>
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Submitted",
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <ActionCell row={row} />,
  },
];

export function OrganizerRequestTable() {
  const [statusFilter, setStatusFilter] = React.useState<string>("PENDING");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const queryString = [
    `limit=${pagination.pageSize}`,
    `page=${pagination.pageIndex + 1}`,
    statusFilter ? `status=${statusFilter}` : "",
  ]
    .filter(Boolean)
    .join("&");

  const { data, isLoading } = useGetOrganizerRequestsQuery(queryString);

  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    state: { pagination },
    manualPagination: true,
    rowCount: data?.totalResults ?? 0,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-4">
      {/* Status filter */}
      <div className="flex gap-2">
        {["PENDING", "APPROVED", "REJECTED", ""].map((s) => (
          <Button
            key={s || "all"}
            size="sm"
            variant={statusFilter === s ? "default" : "outline"}
            onClick={() => { setStatusFilter(s); setPagination((p) => ({ ...p, pageIndex: 0 })); }}
          >
            {s || "All"}
          </Button>
        ))}
      </div>

      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
