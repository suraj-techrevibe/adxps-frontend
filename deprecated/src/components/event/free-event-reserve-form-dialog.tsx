"use client";

import React from "react";
import { toast } from "sonner";
import { isBefore } from "date-fns";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";

import {
  freeEventReserveFormSchema,
  FreeEventReserveFormValues,
} from "@/schemas/event-schema";
import { EventInfo } from "@/types/event";
import { reserveFreeEvent } from "@/services/event-service";

type FreeEventReserveFormDialogProps = {
  eventInfo: EventInfo;
  isDialogOpen: boolean;
  handleChangeDialog: (value: boolean) => void;
};

export function FreeEventReserveFormDialog({
  eventInfo,
  isDialogOpen,
  handleChangeDialog,
}: FreeEventReserveFormDialogProps) {
  const [isFormSubmitting, setIsFormSubmitting] =
    React.useState<boolean>(false);

  const form = useForm<FreeEventReserveFormValues>({
    mode: "onSubmit",
    defaultValues: {
      customer: {
        name: "",
        email: "",
        phone: "",
      },
    },
    resolver: zodResolver(freeEventReserveFormSchema),
  });

  async function handleReserveFreeEvent(
    formValues: FreeEventReserveFormValues
  ) {
    try {
      setIsFormSubmitting(true);

      if (eventInfo.isHidden) {
        throw new Error("Archived event cannot be reserved.");
      }

      if (!eventInfo.isFree) {
        throw new Error("Event must be free.");
      }

      if (eventInfo.isExternalEvent) {
        throw new Error("Event is organized by external party.");
      }

      if (eventInfo.schedule.occurrences.length === 0) {
        throw new Error("Event doesnot contain any schedule details.");
      }

      if (
        isBefore(
          new Date(
            eventInfo.schedule.occurrences[
              eventInfo.schedule.occurrences.length - 1
            ]?.end
          ),
          new Date()
        )
      ) {
        throw new Error("Reservation for this event is already closed.");
      }

      await reserveFreeEvent(eventInfo.slug, formValues);
      form.reset();
      handleChangeDialog(false);
      toast.success("Book event successfully");
    } catch (error: unknown) {
      let errorMessage = "Failed to book event";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsFormSubmitting(false);
    }
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg">Reserve seat</DialogTitle>
          <DialogDescription className="sr-only">
            Reserve seat for free event
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleReserveFreeEvent)}>
            <div className="grid grid-cols-1 gap-4">
              <FormField
                control={form.control}
                name="customer.name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="customer.email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="customer.phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer phone</FormLabel>
                    <FormControl>
                      <PhoneInput
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Enter phone number"
                        defaultCountry="AU"
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <DialogClose asChild>
                  <Button variant="outline" className="flex-1">
                    Cancel
                  </Button>
                </DialogClose>

                <Button
                  type="submit"
                  disabled={isFormSubmitting}
                  className="flex-1"
                >
                  {isFormSubmitting ? (
                    <Loader2Icon className="size-4 animate-spin" />
                  ) : (
                    "Reserve"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
