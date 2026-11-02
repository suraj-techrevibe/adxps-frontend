"use client";

import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CloudAlertIcon,
  PencilIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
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
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Textarea } from "@workspace/ui/components/textarea";
import { ClipboardItem } from "@/components/shared/clipboard-item";
import { Alert, AlertTitle } from "@workspace/ui/components/alert";

import {
  updateBookingWorkflowFormSchema,
  UpdateBookingWorkflowFormValues,
} from "@/schemas/shared";
import { BookingWorkflowStatusEnum } from "@workspace/types/shared";
import {
  useGetLoanInquiryByIdQuery,
  useUpdateLoanInquiryWorkflowMutation,
} from "@/store/api/taxation-api";
import { LoanInquiry } from "@workspace/types/taxation";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";

export function LoanInquiryDetail() {
  const params = useParams<{ loanInquiryId: string }>();

  const {
    data: loanInquiryInfo,
    isLoading,
    isSuccess,
  } = useGetLoanInquiryByIdQuery(params.loanInquiryId);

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
          <h3 className="font-bold text-xl">Unable to load loan inquiry</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified loan inquiry could not be found. Please verify that the
            loan inquiry Id is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        {loanInquiryInfo.userId && (
          <Alert variant="default">
            <AlertCircleIcon />
            <AlertTitle className="line-clamp-none">
              The following inquiry was created from a logged-in user account.{" "}
              <Link href={`/users/${loanInquiryInfo.userId}`} prefetch={false}>
                <Button size="sm" variant="link" className="py-0 px-0.5 h-auto">
                  View user <ArrowUpRightIcon />
                </Button>
              </Link>
            </AlertTitle>
          </Alert>
        )}
        <ContactInfoCard loanInquiryInfo={loanInquiryInfo} />
        <LoanDetailsCard loanInquiryInfo={loanInquiryInfo} />
      </div>

      <div className="flex flex-col gap-4">
        <WorkflowInfoCard loanInquiryInfo={loanInquiryInfo} />
      </div>
    </div>
  );
}

function ContactInfoCard({ loanInquiryInfo }: { loanInquiryInfo: LoanInquiry }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Contact Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Name
          </p>
          <ClipboardItem text={loanInquiryInfo.name} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Email
          </p>
          <ClipboardItem text={loanInquiryInfo.email} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Phone
          </p>
          <ClipboardItem text={loanInquiryInfo.phone} />
        </div>
      </CardContent>
    </Card>
  );
}

function LoanDetailsCard({ loanInquiryInfo }: { loanInquiryInfo: LoanInquiry }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Loan Details</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Source
          </p>
          <Badge variant="outline">
            {loanInquiryInfo.source === "consultation"
              ? "Consultation"
              : "Loan Category"}
          </Badge>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Loan Type
          </p>
          <ClipboardItem text={loanInquiryInfo.loanType ?? "-"} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Loan Amount
          </p>
          <ClipboardItem
            text={
              loanInquiryInfo.loanAmount != null
                ? new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(loanInquiryInfo.loanAmount)
                : "-"
            }
          />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Submitted At
          </p>
          <ClipboardItem text={format(loanInquiryInfo.createdAt, "PPp")} />
        </div>
      </CardContent>
    </Card>
  );
}

function WorkflowInfoCard({ loanInquiryInfo }: { loanInquiryInfo: LoanInquiry }) {
  const [showWorkflowDialog, setShowWorkflowDialog] =
    React.useState<boolean>(false);

  const handleOpenWorkflowInfoDialog = React.useCallback((value: boolean) => {
    setShowWorkflowDialog(value);
  }, []);

  const workflowStatusOption = bookingWorkflowStatuses.find(
    (opt) => opt.value === loanInquiryInfo.workflow.status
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
            {loanInquiryInfo.workflow.status ===
              BookingWorkflowStatusEnum.COMPLETED &&
            loanInquiryInfo.workflow.completedAt
              ? format(loanInquiryInfo.workflow.completedAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Cancelled At
          </p>
          <p className="font-semibold text-sm">
            {loanInquiryInfo.workflow.status ===
              BookingWorkflowStatusEnum.CANCELLED &&
            loanInquiryInfo.workflow.cancelledAt
              ? format(loanInquiryInfo.workflow.cancelledAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Admin Notes
          </p>
          <p className="font-semibold text-sm">
            {loanInquiryInfo.workflow.adminNotes ?? "-"}
          </p>
        </div>
      </CardContent>

      <EditWorkflowInfoDialog
        isOpen={showWorkflowDialog}
        onOpen={handleOpenWorkflowInfoDialog}
        loanInquiryInfo={loanInquiryInfo}
      />
    </Card>
  );
}

function EditWorkflowInfoDialog({
  isOpen,
  onOpen,
  loanInquiryInfo,
}: {
  isOpen: boolean;
  onOpen: (value: boolean) => void;
  loanInquiryInfo: LoanInquiry;
}) {
  const params = useParams<{ loanInquiryId: string }>();

  const [updateLoanInquiryWorkflow, { isLoading: isUpdating }] =
    useUpdateLoanInquiryWorkflowMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingWorkflowStatusTransitions[loanInquiryInfo.workflow.status];

    return bookingWorkflowStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [loanInquiryInfo]);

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
      await updateLoanInquiryWorkflow({
        id: params.loanInquiryId,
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
      status: loanInquiryInfo.workflow.status,
      adminNotes: loanInquiryInfo.workflow.adminNotes ?? "",
    });
  }, [loanInquiryInfo, form]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Workflow Info</DialogTitle>
          <DialogDescription>
            Modify the inquiry&apos;s current workflow state.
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
