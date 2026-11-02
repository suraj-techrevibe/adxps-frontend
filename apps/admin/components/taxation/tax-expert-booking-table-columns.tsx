"use client";

import React from "react";
import { format } from "date-fns";
import { createColumnHelper, Row } from "@tanstack/react-table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckIcon,
  ChevronsUpDownIcon,
} from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@workspace/ui/components/command";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { TaxExpertBookingTableRowActions } from "@/components/taxation/tax-expert-booking-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { TaxExpertBooking } from "@workspace/types/taxation";
import {
  BookingPaymentStatusEnum,
  BookingPaymentUpdatePayload,
} from "@workspace/types/shared";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";
import { bookingPaymentStatusTransitions } from "@/constants/shared/booking-payment-status-transitions";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";
import { taxExpertBookingColumnHeaderMaps } from "@/constants/taxation/tax-expert-booking-column-headers";
import {
  useUpdateTaxExpertBookingPaymentMutation,
  useUpdateTaxExpertBookingWorkflowMutation,
} from "@/store/api/taxation-api";
import { toast } from "@workspace/ui/components/sonner";
import { Spinner } from "@workspace/ui/components/spinner";
import { currencies } from "@/constants/shared/currencies";
import {
  updateBookingPaymentFormSchema,
  UpdateBookingPaymentFormValues,
} from "@/schemas/shared";

const columnHelper = createColumnHelper<TaxExpertBooking>();

export const taxExpertBookingTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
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

  columnHelper.accessor("referenceNumber", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex items-center gap-1">
          #{info.getValue<string>()}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("firstName", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">{`${info.row.original.firstName} ${info.row.original.lastName}`}</span>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("phone", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("workflow.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <WorkflowStatusCell row={info.row} />;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("payment.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <PaymentStatusCell row={info.row} />;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <TaxExpertBookingTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];

function WorkflowStatusCell({ row }: { row: Row<TaxExpertBooking> }) {
  const [updateWorkflow, { isLoading }] =
    useUpdateTaxExpertBookingWorkflowMutation();

  const currentStatus = row.original.workflow.status;
  const statusOption = bookingWorkflowStatuses.find(
    (item) => item.value === currentStatus
  );

  const allowedStatuses = React.useMemo(() => {
    const transitions = bookingWorkflowStatusTransitions[currentStatus];
    return bookingWorkflowStatuses.filter((s) =>
      transitions.includes(s.value)
    );
  }, [currentStatus]);

  async function handleStatusChange(value: string) {
    if (value === currentStatus) return;
    try {
      await updateWorkflow({
        id: row.original.id,
        body: { status: value },
      }).unwrap();
      toast.success("Workflow status updated successfully");
    } catch {
      toast.error("Failed to update workflow status");
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <div className="w-auto sm:w-28">
          <Badge
            variant="outline"
            className={cn(
              statusOption?.className,
              "cursor-pointer"
            )}
          >
            {isLoading ? (
              <Spinner className="size-3" />
            ) : (
              statusOption?.label ?? "-"
            )}
          </Badge>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedStatuses.map((option) => (
          <DropdownMenuItem
            key={option.value}
            disabled={option.value === currentStatus}
            onClick={() => handleStatusChange(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function PaymentStatusCell({ row }: { row: Row<TaxExpertBooking> }) {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const currentStatus = row.original.payment.status;
  const statusOption = bookingPaymentStatuses.find(
    (item) => item.value === currentStatus
  );

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <div className="w-auto sm:w-28">
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {statusOption?.label ?? "-"}
          </Badge>
        </div>
      </DialogTrigger>
      <EditPaymentInfoDialogContent
        bookingId={row.original.id}
        taxExpertBookingInfo={row.original}
        onClose={() => setDialogOpen(false)}
      />
    </Dialog>
  );
}

function EditPaymentInfoDialogContent({
  bookingId,
  taxExpertBookingInfo,
  onClose,
}: {
  bookingId: string;
  taxExpertBookingInfo: TaxExpertBooking;
  onClose: () => void;
}) {
  const [updateTaxExpertBookingPayment, { isLoading: isUpdating }] =
    useUpdateTaxExpertBookingPaymentMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingPaymentStatusTransitions[taxExpertBookingInfo.payment.status];

    return bookingPaymentStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [taxExpertBookingInfo]);

  const form = useForm<UpdateBookingPaymentFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(updateBookingPaymentFormSchema),
    defaultValues: {
      status: "",
      amount: "",
      currency: "AUD",
    },
  });

  async function handleFormSubmit(formValues: UpdateBookingPaymentFormValues) {
    try {
      const payload: BookingPaymentUpdatePayload["body"] = {
        status: formValues.status,
        amount: [
          BookingPaymentStatusEnum.PAID,
          BookingPaymentStatusEnum.REFUNDED,
        ].includes(formValues.status as BookingPaymentStatusEnum)
          ? parseFloat(formValues.amount ?? "")
          : null,
        currency: [
          BookingPaymentStatusEnum.PAID,
          BookingPaymentStatusEnum.REFUNDED,
        ].includes(formValues.status as BookingPaymentStatusEnum)
          ? (formValues.currency ?? "AUD")
          : null,
      };

      await updateTaxExpertBookingPayment({
        id: bookingId,
        body: payload,
      }).unwrap();
      onClose();
      toast.success("Update payment info successfully");
    } catch {
      toast.error("Failed to update payment info");
    }
  }

  React.useEffect(() => {
    form.reset({
      status: taxExpertBookingInfo.payment.status,
      amount: taxExpertBookingInfo.payment.amount
        ? taxExpertBookingInfo.payment.amount.toString()
        : "",
      currency: taxExpertBookingInfo.payment.currency ?? "AUD",
    });
  }, [taxExpertBookingInfo, form]);

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Edit Payment Info</DialogTitle>
        <DialogDescription>
          Modify the booking&apos;s payment details.
        </DialogDescription>
      </DialogHeader>

      <Form {...form}>
        <form className="space-y-4">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select
                  key={field.value}
                  onValueChange={field.onChange}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {statusOptions.map((option) => {
                      return (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {[
            BookingPaymentStatusEnum.PAID,
            BookingPaymentStatusEnum.REFUNDED,
          ].includes(form.watch("status") as BookingPaymentStatusEnum) && (
            <>
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Currency</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between hover:bg-transparent hover:text-foreground",
                              !field.value &&
                                "text-muted-foreground hover:text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              <p className="truncate">{field.value}</p>
                            ) : (
                              "Select currency"
                            )}
                            <ChevronsUpDownIcon className="opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="p-0">
                        <Command>
                          <CommandInput
                            placeholder="Search currency..."
                            className="h-9"
                          />
                          <CommandList>
                            <CommandEmpty>No currency found.</CommandEmpty>
                            <CommandGroup>
                              {currencies
                                .sort((a, b) => a.order - b.order)
                                .map((option) => {
                                  const isSelected =
                                    field.value === option.code;

                                  return (
                                    <CommandItem
                                      key={option.code}
                                      value={option.code}
                                      keywords={[option.name]}
                                      onSelect={field.onChange}
                                    >
                                      <span className="text-muted-foreground w-8">
                                        {option.code}
                                      </span>
                                      {option.name}
                                      <CheckIcon
                                        className={cn(
                                          "ml-auto",
                                          isSelected
                                            ? "opacity-100"
                                            : "opacity-0"
                                        )}
                                      />
                                    </CommandItem>
                                  );
                                })}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}
        </form>
      </Form>

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button
          type="button"
          disabled={isUpdating}
          onClick={form.handleSubmit(handleFormSubmit)}
        >
          {isUpdating ? <Spinner /> : "Update"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
