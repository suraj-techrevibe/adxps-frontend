"use client";

import React from "react";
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
} from "@workspace/ui/components/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { PhoneInput } from "@workspace/ui/components/phone-input";

import {
  freeEventReserveFormSchema,
  FreeEventReserveFormValues,
} from "@/schemas/free-event-reserve-form";
import { useReserveFreeEventMutation } from "@/store/api/eventApi";
import { EventInfo, EventStatusEnum } from "@workspace/types/event";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { useAppSelector } from "@/hooks/use-app-selector";

type FreeEventReserveFormDialogProps = {
  eventInfo: EventInfo;
  isDialogOpen: boolean;
  handleChangeDialog: (value: boolean) => void;
  defaultVariant?: string;
};

export function FreeEventReserveFormDialog({
  eventInfo,
  isDialogOpen,
  handleChangeDialog,
  defaultVariant,
}: FreeEventReserveFormDialogProps) {
  const profile = useAppSelector((state) => state.profile.info);

  const [reserveFreeEvent, { isLoading: isFormSubmitting }] =
    useReserveFreeEventMutation();

  const form = useForm<FreeEventReserveFormValues>({
    mode: "onSubmit",
    defaultValues: {
      ticketVariant: "",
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
      if (eventInfo.status !== EventStatusEnum.PUBLISHED) {
        throw new Error("Event is not published.");
      }

      const ticket = eventInfo.tickets.find((t) => t.variant === formValues.ticketVariant);
      if (!eventInfo.isFree && (!ticket || ticket.price !== 0)) {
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
            ]?.end ?? ""
          ),
          new Date()
        )
      ) {
        throw new Error("Reservation for this event is already closed.");
      }

      await reserveFreeEvent({
        slug: eventInfo.slug,
        body: formValues,
      }).unwrap();
      form.reset();
      handleChangeDialog(false);
      toast.success("Book event successfully");
    } catch (error: unknown) {
      let errorMessage = "Failed to book event";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  }

  React.useEffect(() => {
    if (profile) {
      form.setValue("customer.name", profile.name);
      form.setValue("customer.email", profile.email);
      form.setValue("customer.phone", profile.phone);
    }
    if (defaultVariant) {
      form.setValue("ticketVariant", defaultVariant);
    }
  }, [profile, form, defaultVariant]);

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
                name="ticketVariant"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ticket Type</FormLabel>
                    <Select
                      key={field.value}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {eventInfo.tickets.map((ticket) => {
                          const isSoldOut =
                            ticket.isLimited && ticket.sold >= ticket.total;
                          return (
                            <SelectItem
                              key={ticket.variant}
                              value={ticket.variant}
                              disabled={isSoldOut}
                            >
                              {ticket.variant}
                              {isSoldOut && (
                                <span className="ml-2 text-destructive text-xs font-semibold">
                                  Sold out
                                </span>
                              )}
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
                name="customer.name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full name</FormLabel>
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
                    <FormLabel>Email</FormLabel>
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
                    <FormLabel>Phone</FormLabel>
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
