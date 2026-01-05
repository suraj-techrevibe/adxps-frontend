"use client";

import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
  PencilIcon,
} from "lucide-react";
import React from "react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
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
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Textarea } from "@workspace/ui/components/textarea";
import { ClipboardItem } from "@/components/shared/clipboard-item";
import { Alert, AlertTitle } from "@workspace/ui/components/alert";

import {
  updateBookingPaymentFormSchema,
  UpdateBookingPaymentFormValues,
  updateBookingWorkflowFormSchema,
  UpdateBookingWorkflowFormValues,
} from "@/schemas/shared";
import {
  BookingPaymentStatusEnum,
  BookingPaymentUpdatePayload,
  BookingWorkflowStatusEnum,
} from "@workspace/types/shared";
import {
  useGetTravelPackageBookingByIdQuery,
  useUpdateTravelPackageBookingPaymentMutation,
  useUpdateTravelPackageBookingWorkflowMutation,
} from "@/store/api/travel-api";
import {
  TravelPackageBooking,
  TravelPassengerGroup,
} from "@workspace/types/travel";
import { cn } from "@workspace/ui/lib/utils";
import { currencies } from "@/constants/shared/currencies";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import Link from "next/link";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";
import { bookingPaymentStatusTransitions } from "@/constants/shared/booking-payment-status-transitions";

export function TravelPackageBookingDetail() {
  const params = useParams<{ travelPackageBookingId: string }>();

  const {
    data: travelPackageBookingInfo,
    isLoading,
    isSuccess,
  } = useGetTravelPackageBookingByIdQuery(params.travelPackageBookingId);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner className="size-5" />
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">
            Unable to load travel package booking
          </h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified travel package booking could not be found. Please
            verify that the travel package booking Id is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        {travelPackageBookingInfo.userId && (
          <Alert variant="default">
            <AlertCircleIcon />
            <AlertTitle className="line-clamp-none">
              The following booking was created from a logged-in user account.{" "}
              <Link
                href={`/users/${travelPackageBookingInfo.userId}`}
                prefetch={false}
              >
                <Button size="sm" variant="link" className="py-0 px-0.5 h-auto">
                  View user <ArrowUpRightIcon />
                </Button>
              </Link>
            </AlertTitle>
          </Alert>
        )}
        <CustomerInfoCard travelPackageBookingInfo={travelPackageBookingInfo} />
        <BookingInfoCard travelPackageBookingInfo={travelPackageBookingInfo} />
        <AdditionalInfoCard
          travelPackageBookingInfo={travelPackageBookingInfo}
        />
      </div>

      <div className="flex flex-col gap-4">
        <WorkflowInfoCard travelPackageBookingInfo={travelPackageBookingInfo} />
        <PaymentInfoCard travelPackageBookingInfo={travelPackageBookingInfo} />
      </div>
    </div>
  );
}

function CustomerInfoCard({
  travelPackageBookingInfo,
}: {
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Customer Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            First Name
          </p>
          <ClipboardItem text={travelPackageBookingInfo.firstName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Last Name
          </p>
          <ClipboardItem text={travelPackageBookingInfo.lastName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Email
          </p>
          <ClipboardItem text={travelPackageBookingInfo.email} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Phone
          </p>
          <ClipboardItem text={travelPackageBookingInfo.phone} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Address
          </p>
          <ClipboardItem text={travelPackageBookingInfo.address} />
        </div>
      </CardContent>
    </Card>
  );
}

function BookingInfoCard({
  travelPackageBookingInfo,
}: {
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Booking Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Package Name
          </p>
          <ClipboardItem text={travelPackageBookingInfo.packageName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Duration
          </p>
          <ClipboardItem text={travelPackageBookingInfo.duration.toString()} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Destination Location
          </p>
          <ClipboardItem text={travelPackageBookingInfo.destinationLocation} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Departure Date
          </p>
          <ClipboardItem
            text={
              travelPackageBookingInfo.departureDate
                ? format(travelPackageBookingInfo.departureDate, "PP")
                : "-"
            }
          />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Include Airport Pickup
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {travelPackageBookingInfo.includeAirportPickup ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Include Hotel Booking
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {travelPackageBookingInfo.includeHotelBooking ? "Yes" : "No"}
          </p>
        </div>

        <PassengerGroup passengers={travelPackageBookingInfo.passengers} />
      </CardContent>
    </Card>
  );
}

function PassengerGroup({
  passengers,
}: {
  passengers?: TravelPassengerGroup | null;
}) {
  const totalPassengers = React.useMemo(() => {
    if (!passengers) return 0;

    return Object.values(passengers).reduce(
      (total, list) => total + (list?.length ?? 0),
      0
    );
  }, [passengers]);

  if (!passengers || totalPassengers === 0) {
    return null;
  }

  return (
    <div className="col-span-1 lg:col-span-2">
      <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
        Passengers ({totalPassengers})
      </p>

      <div className="text-xs border px-3 py-2 rounded-lg space-y-2">
        {passengers.adults.length > 0 && (
          <p>
            <span className="font-medium">
              Adults ({passengers.adults.length}) :
            </span>
            &nbsp;
            <span className="text-muted-foreground">
              {passengers.adults.join(", ")}
            </span>
          </p>
        )}

        {passengers.children.length > 0 && (
          <p>
            <span className="font-medium">
              Children ({passengers.children.length}) :
            </span>
            &nbsp;
            <span className="text-muted-foreground">
              {passengers.children.join(", ")}
            </span>
          </p>
        )}

        {passengers.infants.length > 0 && (
          <p>
            <span className="font-medium">
              Infants ({passengers.infants.length}) :
            </span>
            &nbsp;
            <span className="text-muted-foreground">
              {passengers.infants.join(", ")}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

function AdditionalInfoCard({
  travelPackageBookingInfo,
}: {
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Additional Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="col-span-1 lg:col-span-2">
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Notes
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {travelPackageBookingInfo.notes}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function WorkflowInfoCard({
  travelPackageBookingInfo,
}: {
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  const [showWorkflowDialog, setShowWorkflowDialog] =
    React.useState<boolean>(false);

  const handleOpenWorkflowInfoDialog = React.useCallback((value: boolean) => {
    setShowWorkflowDialog(value);
  }, []);

  const workflowStatusOption = bookingWorkflowStatuses.find(
    (opt) => opt.value === travelPackageBookingInfo.workflow.status
  );

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Workflow Info</CardTitle>
        <CardAction>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => handleOpenWorkflowInfoDialog(true)}
          >
            <PencilIcon />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Status
          </p>
          <Badge variant="default" className={workflowStatusOption?.className}>
            {workflowStatusOption?.label}
          </Badge>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Completed At
          </p>
          <p className="font-semibold text-sm">
            {travelPackageBookingInfo.workflow.status ===
              BookingWorkflowStatusEnum.COMPLETED &&
            travelPackageBookingInfo.workflow.completedAt
              ? format(travelPackageBookingInfo.workflow.completedAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Cancelled At
          </p>
          <p className="font-semibold text-sm">
            {travelPackageBookingInfo.workflow.status ===
              BookingWorkflowStatusEnum.CANCELLED &&
            travelPackageBookingInfo.workflow.cancelledAt
              ? format(travelPackageBookingInfo.workflow.cancelledAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Admin Notes
          </p>
          <p className="font-semibold text-sm">
            {travelPackageBookingInfo.workflow.adminNotes ?? "-"}
          </p>
        </div>
      </CardContent>

      <EditWorkflowInfoDialog
        isOpen={showWorkflowDialog}
        onOpen={handleOpenWorkflowInfoDialog}
        travelPackageBookingInfo={travelPackageBookingInfo}
      />
    </Card>
  );
}

function EditWorkflowInfoDialog({
  isOpen,
  onOpen,
  travelPackageBookingInfo,
}: {
  isOpen: boolean;
  onOpen: (value: boolean) => void;
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  const params = useParams<{ travelPackageBookingId: string }>();

  const [updateTravelPackageBookingWorkflow, { isLoading: isUpdating }] =
    useUpdateTravelPackageBookingWorkflowMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingWorkflowStatusTransitions[
        travelPackageBookingInfo.workflow.status
      ];

    return bookingWorkflowStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [travelPackageBookingInfo]);

  const form = useForm<UpdateBookingWorkflowFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(updateBookingWorkflowFormSchema),
    defaultValues: {
      status: "",
      adminNotes: "",
    },
  });

  async function handleFormSubmit(formValues: UpdateBookingWorkflowFormValues) {
    try {
      await updateTravelPackageBookingWorkflow({
        id: params.travelPackageBookingId,
        body: formValues,
      }).unwrap();
      onOpen(false);
      toast.success("Update workflow info successfully");
    } catch {
      toast.error("Failed to update workflow info");
    }
  }

  React.useEffect(() => {
    form.reset({
      status: travelPackageBookingInfo.workflow.status,
      adminNotes: travelPackageBookingInfo.workflow.adminNotes ?? "",
    });
  }, [travelPackageBookingInfo, form]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Workflow Info</DialogTitle>
          <DialogDescription>
            Modify the booking&apos;s current workflow state.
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

            <FormField
              control={form.control}
              name="adminNotes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Admin Notes</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter notes" {...field} />
                  </FormControl>
                  <FormDescription>
                    Internal notes for administrators.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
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
    </Dialog>
  );
}

function PaymentInfoCard({
  travelPackageBookingInfo,
}: {
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  const [showPaymentDialog, setShowPaymentDialog] =
    React.useState<boolean>(false);

  const handleOpenPaymentInfoDialog = React.useCallback((value: boolean) => {
    setShowPaymentDialog(value);
  }, []);

  const paymentStatusOption = bookingPaymentStatuses.find(
    (opt) => opt.value === travelPackageBookingInfo.payment.status
  );

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Payment Info</CardTitle>
        <CardAction>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => handleOpenPaymentInfoDialog(true)}
          >
            <PencilIcon />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Status
          </p>
          <Badge variant="default" className={paymentStatusOption?.className}>
            {paymentStatusOption?.label}
          </Badge>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Amount
          </p>
          <p className="font-semibold text-sm">
            {[
              BookingPaymentStatusEnum.PAID,
              BookingPaymentStatusEnum.REFUNDED,
            ].includes(travelPackageBookingInfo.payment.status) &&
            travelPackageBookingInfo.payment.amount &&
            travelPackageBookingInfo.payment.currency
              ? `${getCurrencySymbol(travelPackageBookingInfo.payment.currency)}${travelPackageBookingInfo.payment.amount}`
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Paid At
          </p>
          <p className="font-semibold text-sm">
            {travelPackageBookingInfo.payment.status ===
              BookingPaymentStatusEnum.PAID &&
            travelPackageBookingInfo.payment.paidAt
              ? format(travelPackageBookingInfo.payment.paidAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Refunded At
          </p>
          <p className="font-semibold text-sm">
            {travelPackageBookingInfo.payment.status ===
              BookingPaymentStatusEnum.REFUNDED &&
            travelPackageBookingInfo.payment.refundedAt
              ? format(travelPackageBookingInfo.payment.refundedAt, "PPp")
              : "-"}
          </p>
        </div>
      </CardContent>

      <EditPaymentInfoDialog
        isOpen={showPaymentDialog}
        onOpen={handleOpenPaymentInfoDialog}
        travelPackageBookingInfo={travelPackageBookingInfo}
      />
    </Card>
  );
}

function EditPaymentInfoDialog({
  isOpen,
  onOpen,
  travelPackageBookingInfo,
}: {
  isOpen: boolean;
  onOpen: (value: boolean) => void;
  travelPackageBookingInfo: TravelPackageBooking;
}) {
  const params = useParams<{ travelPackageBookingId: string }>();

  const [updateTravelPackageBookingPayment, { isLoading: isUpdating }] =
    useUpdateTravelPackageBookingPaymentMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingPaymentStatusTransitions[travelPackageBookingInfo.payment.status];

    return bookingPaymentStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [travelPackageBookingInfo]);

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

      await updateTravelPackageBookingPayment({
        id: params.travelPackageBookingId,
        body: payload,
      }).unwrap();
      onOpen(false);
      toast.success("Update payment info successfully");
    } catch {
      toast.error("Failed to update payment info");
    }
  }

  React.useEffect(() => {
    form.reset({
      status: travelPackageBookingInfo.payment.status,
      amount: travelPackageBookingInfo.payment.amount
        ? travelPackageBookingInfo.payment.amount.toString()
        : "",
      currency: travelPackageBookingInfo.payment.currency ?? "AUD",
    });
  }, [travelPackageBookingInfo, form]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpen}>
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
    </Dialog>
  );
}
