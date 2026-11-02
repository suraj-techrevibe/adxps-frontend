"use client";

import { useState } from "react";
import { Row } from "@tanstack/react-table";
import { EllipsisIcon, Trash2Icon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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

import { useAppSelector } from "@/hooks/use-app-selector";
import { ModifiedVoucher } from "@workspace/types/voucher";
import { voucherStatuses } from "@/constants/voucher/voucher-statuses";
import {
  useChangeVoucherStatusByIdMutation,
  useDeleteVoucherMutation,
} from "@/store/api/voucher-api";

interface VoucherTableRowActionsProps {
  row: Row<ModifiedVoucher>;
}

export function VoucherTableRowActions({ row }: VoucherTableRowActionsProps) {
  const profile = useAppSelector((state) => state.profile.info);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [changeVoucherStatus] = useChangeVoucherStatusByIdMutation();
  const [deleteVoucher, { isLoading: deleting }] = useDeleteVoucherMutation();

  async function handleDelete() {
    try {
      await deleteVoucher(row.original.id).unwrap();
      toast.success("Voucher deleted");
    } catch {
      toast.error("Failed to delete voucher");
    }
  }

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
          <AlertDialogTitle>Delete Voucher</AlertDialogTitle>
          <AlertDialogDescription>
            Delete this voucher? This will soft-delete it from the system.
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
