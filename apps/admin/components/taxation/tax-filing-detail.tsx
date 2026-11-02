"use client";

import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
  LinkIcon,
  PencilIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { PhotoProvider, PhotoView } from "react-photo-view";

import "react-photo-view/dist/react-photo-view.css";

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
  useGetTaxFilingByIdQuery,
  useUpdateTaxFilingPaymentMutation,
  useUpdateTaxFilingWorkflowMutation,
} from "@/store/api/taxation-api";
import { cn } from "@workspace/ui/lib/utils";
import { TaxFiling } from "@workspace/types/taxation";
import { currencies } from "@/constants/shared/currencies";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";
import { bookingPaymentStatusTransitions } from "@/constants/shared/booking-payment-status-transitions";

export function TaxFilingDetail() {
  const params = useParams<{ taxFilingId: string }>();

  const {
    data: taxFilingInfo,
    isLoading,
    isSuccess,
  } = useGetTaxFilingByIdQuery(params.taxFilingId);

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
          <h3 className="font-bold text-xl">Unable to load tax filing</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified tax filing could not be found. Please verify that the
            tax filing Id is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        {taxFilingInfo.userId && (
          <Alert variant="default">
            <AlertCircleIcon />
            <AlertTitle className="line-clamp-none">
              The following booking was created from a logged-in user account.{" "}
              <Link href={`/users/${taxFilingInfo.userId}`} prefetch={false}>
                <Button size="sm" variant="link" className="py-0 px-0.5 h-auto">
                  View user <ArrowUpRightIcon />
                </Button>
              </Link>
            </AlertTitle>
          </Alert>
        )}
        <PersonalInfoCard taxFilingInfo={taxFilingInfo} />
        <ContactInfoCard taxFilingInfo={taxFilingInfo} />
        <EmploymentInfoCard taxFilingInfo={taxFilingInfo} />
        <ABNInfoCard taxFilingInfo={taxFilingInfo} />
        <ShareMarketInfoCard taxFilingInfo={taxFilingInfo} />
        <SpouseInfoCard taxFilingInfo={taxFilingInfo} />
        <BankDetailsCard taxFilingInfo={taxFilingInfo} />
        <DocumentsCard taxFilingInfo={taxFilingInfo} />
        <AdditionalInfoCard taxFilingInfo={taxFilingInfo} />
      </div>

      <div className="flex flex-col gap-4">
        <WorkflowInfoCard taxFilingInfo={taxFilingInfo} />
        <PaymentInfoCard taxFilingInfo={taxFilingInfo} />
      </div>
    </div>
  );
}

function PersonalInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Personal Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Title
          </p>
          <ClipboardItem text={taxFilingInfo.title} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            First Name
          </p>
          <ClipboardItem text={taxFilingInfo.firstName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Middle Name
          </p>
          <ClipboardItem text={taxFilingInfo.middleName ?? "-"} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Last Name
          </p>
          <ClipboardItem text={taxFilingInfo.lastName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Gender
          </p>
          <ClipboardItem text={taxFilingInfo.gender} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Date of birth
          </p>
          <ClipboardItem text={taxFilingInfo.dateOfBirth} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Visa status
          </p>
          <ClipboardItem text={taxFilingInfo.visaStatus} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Has Medicare?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {taxFilingInfo.hasMedicare ? "Yes" : "No"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ContactInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Contact Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Email
          </p>
          <ClipboardItem text={taxFilingInfo.email} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Phone
          </p>
          <ClipboardItem text={taxFilingInfo.phone} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            State
          </p>
          <ClipboardItem text={taxFilingInfo.address.state} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            City
          </p>
          <ClipboardItem text={taxFilingInfo.address.city} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Street Address
          </p>
          <ClipboardItem text={taxFilingInfo.address.streetAddress} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Postal Code
          </p>
          <ClipboardItem text={taxFilingInfo.address.postalCode} />
        </div>
      </CardContent>
    </Card>
  );
}

function EmploymentInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Employment Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Work Position
          </p>
          <ClipboardItem text={taxFilingInfo.workPosition} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Tax File Number
          </p>
          <ClipboardItem text={taxFilingInfo.taxFileNumber} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Number of jobs
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {taxFilingInfo.numberOfJobsOnTax}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ABNInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>ABN Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Has ABN Income?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {taxFilingInfo.abn.hasIncomeOnABN ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            ABN Number
          </p>
          <ClipboardItem
            text={
              taxFilingInfo.abn.hasIncomeOnABN && taxFilingInfo.abn.abnNumber
                ? taxFilingInfo.abn.abnNumber
                : "-"
            }
          />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Income on ABN
          </p>
          <ClipboardItem
            text={
              taxFilingInfo.abn.hasIncomeOnABN && taxFilingInfo.abn.incomeOnABN
                ? `$${taxFilingInfo.abn.incomeOnABN}`
                : "-"
            }
          />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Total Claimable Expenses
          </p>
          <ClipboardItem
            text={
              taxFilingInfo.abn.hasIncomeOnABN &&
              taxFilingInfo.abn.totalClaimableExpenses
                ? `$${taxFilingInfo.abn.totalClaimableExpenses}`
                : "-"
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

function ShareMarketInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Share Market Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Has Share Market Trading?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {taxFilingInfo.shareMarket.hasShareMarketTrade ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Income on Share Market
          </p>
          <ClipboardItem
            text={
              taxFilingInfo.spouse.taxableIncome
                ? `$${taxFilingInfo.spouse.taxableIncome}`
                : "-"
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

function SpouseInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Spouse Info</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Has Spouse For Full Year?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {taxFilingInfo.spouse.hasSpouseForFullYear ? "Yes" : "No"}
          </p>
        </div>

        {taxFilingInfo.spouse.hasSpouseForFullYear && (
          <>
            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                First Name
              </p>
              <ClipboardItem
                text={
                  taxFilingInfo.spouse.firstName
                    ? taxFilingInfo.spouse.firstName
                    : "-"
                }
              />
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Last Name
              </p>
              <ClipboardItem
                text={
                  taxFilingInfo.spouse.lastName
                    ? taxFilingInfo.spouse.lastName
                    : "-"
                }
              />
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Date of birth
              </p>
              <ClipboardItem
                text={
                  taxFilingInfo.spouse.dateOfBirth
                    ? format(taxFilingInfo.spouse.dateOfBirth, "PP")
                    : "-"
                }
              />
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Tax file number
              </p>
              <ClipboardItem
                text={
                  taxFilingInfo.spouse.taxFileNumber
                    ? taxFilingInfo.spouse.taxFileNumber
                    : "-"
                }
              />
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Taxable Income
              </p>
              <ClipboardItem
                text={
                  taxFilingInfo.shareMarket.incomeOnShareMarket
                    ? `$${taxFilingInfo.shareMarket.incomeOnShareMarket}`
                    : "-"
                }
              />
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Number of children
              </p>
              <p className="text-xs border px-3 py-2 rounded-lg">
                {taxFilingInfo.spouse.numberOfChildren ?? "-"}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Has Residency
              </p>
              <p className="text-xs border px-3 py-2 rounded-lg">
                {taxFilingInfo.spouse.hasResidency === null
                  ? "-"
                  : taxFilingInfo.spouse.hasResidency
                    ? "Yes"
                    : "No"}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function BankDetailsCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Bank Details</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Account Holder
          </p>
          <ClipboardItem text={taxFilingInfo.bank.accountHolderName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Bank Name
          </p>
          <ClipboardItem text={taxFilingInfo.bank.bankName} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            BSB Number
          </p>
          <ClipboardItem text={taxFilingInfo.bank.bsbNumber} />
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Account Number
          </p>
          <ClipboardItem text={taxFilingInfo.bank.accountNumber} />
        </div>
      </CardContent>
    </Card>
  );
}

function DocumentsCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Identification
          </p>
          <PhotoProvider>
            <PhotoView src={taxFilingInfo.identificationDoc}>
              <Button size="sm" variant="link">
                View <LinkIcon />
              </Button>
            </PhotoView>
          </PhotoProvider>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Payment Receipt
          </p>
          <PhotoProvider>
            <PhotoView src={taxFilingInfo.paymentDoc ?? undefined}>
              <Button size="sm" variant="link">
                View <LinkIcon />
              </Button>
            </PhotoView>
          </PhotoProvider>
        </div>
      </CardContent>
    </Card>
  );
}

function AdditionalInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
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
            {taxFilingInfo.notes}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function WorkflowInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  const [showWorkflowDialog, setShowWorkflowDialog] =
    React.useState<boolean>(false);

  const handleOpenWorkflowInfoDialog = React.useCallback((value: boolean) => {
    setShowWorkflowDialog(value);
  }, []);

  const workflowStatusOption = bookingWorkflowStatuses.find(
    (opt) => opt.value === taxFilingInfo.workflow.status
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
            {taxFilingInfo.workflow.status ===
              BookingWorkflowStatusEnum.COMPLETED &&
            taxFilingInfo.workflow.completedAt
              ? format(taxFilingInfo.workflow.completedAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Cancelled At
          </p>
          <p className="font-semibold text-sm">
            {taxFilingInfo.workflow.status ===
              BookingWorkflowStatusEnum.CANCELLED &&
            taxFilingInfo.workflow.cancelledAt
              ? format(taxFilingInfo.workflow.cancelledAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Admin Notes
          </p>
          <p className="font-semibold text-sm">
            {taxFilingInfo.workflow.adminNotes ?? "-"}
          </p>
        </div>
      </CardContent>

      <EditWorkflowInfoDialog
        isOpen={showWorkflowDialog}
        onOpen={handleOpenWorkflowInfoDialog}
        taxFilingInfo={taxFilingInfo}
      />
    </Card>
  );
}

function EditWorkflowInfoDialog({
  isOpen,
  onOpen,
  taxFilingInfo,
}: {
  isOpen: boolean;
  onOpen: (value: boolean) => void;
  taxFilingInfo: TaxFiling;
}) {
  const params = useParams<{ taxFilingId: string }>();

  const [updateTaxFilingWorkflow, { isLoading: isUpdating }] =
    useUpdateTaxFilingWorkflowMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingWorkflowStatusTransitions[taxFilingInfo.workflow.status];

    return bookingWorkflowStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [taxFilingInfo]);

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
      await updateTaxFilingWorkflow({
        id: params.taxFilingId,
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
      status: taxFilingInfo.workflow.status,
      adminNotes: taxFilingInfo.workflow.adminNotes ?? "",
    });
  }, [taxFilingInfo, form]);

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

function PaymentInfoCard({ taxFilingInfo }: { taxFilingInfo: TaxFiling }) {
  const [showPaymentDialog, setShowPaymentDialog] =
    React.useState<boolean>(false);

  const handleOpenPaymentInfoDialog = React.useCallback((value: boolean) => {
    setShowPaymentDialog(value);
  }, []);

  const paymentStatusOption = bookingPaymentStatuses.find(
    (opt) => opt.value === taxFilingInfo.payment.status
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
            ].includes(taxFilingInfo.payment.status) &&
            taxFilingInfo.payment.amount &&
            taxFilingInfo.payment.currency
              ? `${getCurrencySymbol(taxFilingInfo.payment.currency)}${taxFilingInfo.payment.amount}`
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Paid At
          </p>
          <p className="font-semibold text-sm">
            {taxFilingInfo.payment.status === BookingPaymentStatusEnum.PAID &&
            taxFilingInfo.payment.paidAt
              ? format(taxFilingInfo.payment.paidAt, "PPp")
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Refunded At
          </p>
          <p className="font-semibold text-sm">
            {taxFilingInfo.payment.status ===
              BookingPaymentStatusEnum.REFUNDED &&
            taxFilingInfo.payment.refundedAt
              ? format(taxFilingInfo.payment.refundedAt, "PPp")
              : "-"}
          </p>
        </div>
      </CardContent>

      <EditPaymentInfoDialog
        isOpen={showPaymentDialog}
        onOpen={handleOpenPaymentInfoDialog}
        taxFilingInfo={taxFilingInfo}
      />
    </Card>
  );
}

function EditPaymentInfoDialog({
  isOpen,
  onOpen,
  taxFilingInfo,
}: {
  isOpen: boolean;
  onOpen: (value: boolean) => void;
  taxFilingInfo: TaxFiling;
}) {
  const params = useParams<{ taxFilingId: string }>();

  const [updateTaxFilingPayment, { isLoading: isUpdating }] =
    useUpdateTaxFilingPaymentMutation();

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingPaymentStatusTransitions[taxFilingInfo.payment.status];

    return bookingPaymentStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [taxFilingInfo]);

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

      await updateTaxFilingPayment({
        id: params.taxFilingId,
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
      status: taxFilingInfo.payment.status,
      amount: taxFilingInfo.payment.amount
        ? taxFilingInfo.payment.amount.toString()
        : "",
      currency: taxFilingInfo.payment.currency ?? "AUD",
    });
  }, [taxFilingInfo, form]);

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
