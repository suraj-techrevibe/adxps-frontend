"use client";

import React from "react";
import {
  ColumnDef,
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  MoreHorizontalIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { Input } from "@workspace/ui/components/input";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import { useRouter } from "next/navigation";

import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import {
  useGetOrganizerRequestsQuery,
  useApproveOrganizerRequestMutation,
  useRejectOrganizerRequestMutation,
  useDeleteOrganizerRequestMutation,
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

const statusConfig: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Pending", className: "bg-yellow-500 text-white cursor-pointer" },
  APPROVED: { label: "Approved", className: "bg-teal-500 text-white" },
  REJECTED: { label: "Rejected", className: "bg-destructive text-white" },
};

function StatusCell({ row }: { row: { original: OrganizerRequest } }) {
  const [approve, { isLoading: approving }] = useApproveOrganizerRequestMutation();
  const [reject, { isLoading: rejecting }] = useRejectOrganizerRequestMutation();
  const [rejectDialogOpen, setRejectDialogOpen] = React.useState(false);
  const [rejectionReason, setRejectionReason] = React.useState("");

  const config = statusConfig[row.original.status];
  const isPending = row.original.status === "PENDING";

  async function handleApprove() {
    try {
      await approve(row.original.id).unwrap();
      toast.success("Request approved");
    } catch {
      toast.error("Failed to approve request");
    }
  }

  async function handleReject() {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    try {
      await reject({ requestId: row.original.id, rejectionReason }).unwrap();
      toast.success("Request rejected");
      setRejectDialogOpen(false);
      setRejectionReason("");
    } catch {
      toast.error("Failed to reject request");
    }
  }

  if (!isPending) {
    return (
      <Badge variant="outline" className={config?.className}>
        {config?.label ?? row.original.status}
      </Badge>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={approving || rejecting}>
          <div>
            <Badge variant="outline" className={config?.className}>
              {approving || rejecting ? "Updating..." : config?.label}
            </Badge>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-36">
          <DropdownMenuItem onClick={handleApprove} disabled={approving || rejecting}>
            <CheckCircleIcon className="size-4 mr-2 text-teal-600" />
            Approve
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(e) => { e.preventDefault(); setRejectDialogOpen(true); }}
            disabled={approving || rejecting}
            className="text-destructive focus:text-destructive"
          >
            <XCircleIcon className="size-4 mr-2" />
            Reject
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Organiser Request</DialogTitle>
            <DialogDescription>
              Reject <strong>{row.original.firstName} {row.original.lastName}</strong>&apos;s organiser application.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <Label htmlFor="rejectionReason">Reason for rejection</Label>
            <Textarea
              id="rejectionReason"
              placeholder="Provide a reason for rejection..."
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setRejectDialogOpen(false); setRejectionReason(""); }}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={rejecting || !rejectionReason.trim()}
            >
              {rejecting ? "Rejecting..." : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ActionCell({ row }: { row: { original: OrganizerRequest } }) {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [deleteRequest, { isLoading: isDeleting }] = useDeleteOrganizerRequestMutation();

  async function handleDelete() {
    try {
      await deleteRequest(row.original.id).unwrap();
      toast.success("Organiser request deleted");
      setDeleteDialogOpen(false);
    } catch {
      toast.error("Failed to delete organiser request");
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreHorizontalIcon className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-36">
          <DropdownMenuItem onClick={() => router.push(`/event-organizer-requests/${row.original.id}`)}>
            <EyeIcon className="size-4 mr-2" />
            View
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            disabled={isDeleting}
            onSelect={(e) => {
              e.preventDefault();
              setDeleteDialogOpen(true);
            }}
            className="text-destructive focus:text-destructive cursor-pointer"
          >
            <Trash2Icon className="size-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Organiser Request</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the organiser application from{" "}
              <strong>{row.original.firstName} {row.original.lastName}</strong> ({row.original.organizationName})? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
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
    cell: ({ row }) => <StatusCell row={row} />,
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

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
] as const;

export function OrganizerRequestTable() {
  const [statusFilter, setStatusFilter] = React.useState("");
  const [searchText, setSearchText] = React.useState("");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const debouncedSearch = useDebounce(searchText);

  const params = new URLSearchParams();
  params.set("limit", String(pagination.pageSize));
  params.set("page", String(pagination.pageIndex + 1));
  if (statusFilter) params.set("status", statusFilter);
  if (debouncedSearch) params.set("search", debouncedSearch);

  const queryString = params.toString();

  const { data, isLoading, isFetching, isError, refetch } = useGetOrganizerRequestsQuery(queryString);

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
      {/* Toolbar: Search + Status filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search name, email, organisation..."
            className="pl-8"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setPagination((p) => ({ ...p, pageIndex: 0 }));
            }}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTIONS.map(({ value, label }) => (
            <Button
              key={value || "all"}
              size="sm"
              variant={statusFilter === value ? "default" : "outline"}
              onClick={() => { setStatusFilter(value); setPagination((p) => ({ ...p, pageIndex: 0 })); }}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} searchValue={searchText} onSearchChange={setSearchText} />
      <DataTablePagination table={table} />
    </div>
  );
}
