"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Badge } from "@workspace/ui/components/badge";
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
  Form,
  FormControl,
  FormDescription,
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
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Textarea } from "@workspace/ui/components/textarea";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { ContactSubmission } from "@workspace/types/inquiry";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";
import {
  updateBookingWorkflowFormSchema,
  UpdateBookingWorkflowFormValues,
} from "@/schemas/shared";
import { useUpdateContactSubmissionWorkflowMutation } from "@/store/api/contact-submission-api";

interface ContactSubmissionWorkflowCellProps {
  contactSubmission: ContactSubmission;
}

export function ContactSubmissionWorkflowCell({
  contactSubmission,
}: ContactSubmissionWorkflowCellProps) {
  const [open, setOpen] = React.useState(false);
  const [updateWorkflow, { isLoading: isUpdating }] =
    useUpdateContactSubmissionWorkflowMutation();

  const statusOption = bookingWorkflowStatuses.find(
    (item) => item.value === contactSubmission.workflow.status
  );

  const statusOptions = React.useMemo(() => {
    const allowedStatuses =
      bookingWorkflowStatusTransitions[contactSubmission.workflow.status];
    return bookingWorkflowStatuses.filter((i) =>
      allowedStatuses.includes(i.value)
    );
  }, [contactSubmission]);

  const form = useForm<UpdateBookingWorkflowFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(updateBookingWorkflowFormSchema),
    defaultValues: {
      status: "",
      adminNotes: "",
    },
  });

  async function handleFormSubmit(values: UpdateBookingWorkflowFormValues) {
    try {
      await updateWorkflow({
        id: contactSubmission.id,
        body: values,
      }).unwrap();
      setOpen(false);
      toast.success("Update workflow info successfully");
    } catch {
      toast.error("Failed to update workflow info");
    }
  }

  React.useEffect(() => {
    if (open) {
      form.reset({
        status: contactSubmission.workflow.status,
        adminNotes: contactSubmission.workflow.adminNotes ?? "",
      });
    }
  }, [open, contactSubmission, form]);

  return (
    <>
      <div className="w-auto sm:w-28">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus:outline-none"
        >
          <Badge
            variant="outline"
            className={cn(
              statusOption?.className,
              "cursor-pointer hover:opacity-80"
            )}
          >
            {statusOption?.label ?? "-"}
          </Badge>
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Workflow Info</DialogTitle>
            <DialogDescription>
              Modify the submission&apos;s current workflow state.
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
                        {statusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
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
    </>
  );
}
