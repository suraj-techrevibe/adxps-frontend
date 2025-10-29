"use client";

import React from "react";
import { isBefore } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, MinusIcon, PlusIcon, TicketIcon } from "lucide-react";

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { Tabs, TabsContent } from "@workspace/ui/components/tabs";

import {
  eventBookingFormSchema,
  EventBookingFormValues,
} from "@/schemas/event";
import { EventInfo, EventStatusEnum } from "@workspace/types/event";
import { useCreateEventBookingMutation } from "@/store/api/event-api";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { roundOffFractionalNumber } from "@workspace/utils/round-off-fractional-number";
import { eventBookingPaymentMethods } from "@/constants/event/event-booking-payment-methods";

type EventBookingFormDialogProps = {
  eventInfo: EventInfo;
  isDialogOpen: boolean;
  handleChangeDialog: (value: boolean) => void;
};

export function EventBookingFormDialog({
  eventInfo,
  isDialogOpen,
  handleChangeDialog,
}: EventBookingFormDialogProps) {
  const [activeTab, setActiveTab] = React.useState<string>("first");

  const [createEventBooking, { isLoading: isFormSubmitting }] =
    useCreateEventBookingMutation();

  const form = useForm<EventBookingFormValues>({
    mode: "onSubmit",
    defaultValues: {
      tickets: eventInfo.tickets.reduce(
        (acc, ticket) => {
          acc[ticket.variant] = 0;
          return acc;
        },
        {} as Record<string, number>
      ),
      customer: {
        name: "",
        email: "",
        phone: "",
      },
      paymentMethod: "",
    },
    resolver: zodResolver(eventBookingFormSchema),
  });

  const bookedTickets = form.watch("tickets");

  const totalAmount = React.useMemo(() => {
    return Object.entries(bookedTickets).reduce(
      (total, [variant, quantity]) => {
        const ticket = eventInfo.tickets.find((t) => t.variant === variant);
        return total + (ticket ? ticket.price * quantity : 0);
      },
      0
    );
  }, [bookedTickets, eventInfo.tickets]);

  const totalTickets = React.useMemo(() => {
    return Object.values(bookedTickets).reduce(
      (sum, quantity) => sum + quantity,
      0
    );
  }, [bookedTickets]);

  function handleUpdateQuantity(
    action: "add" | "remove",
    ticketVariant: string
  ) {
    const currentQuantity = bookedTickets[ticketVariant] ?? 0;

    if (action === "add") {
      form.setValue("tickets", {
        ...bookedTickets,
        [ticketVariant]: Math.min(currentQuantity + 1, 10),
      });
    }

    if (action === "remove") {
      form.setValue("tickets", {
        ...bookedTickets,
        [ticketVariant]: Math.max(currentQuantity - 1, 0),
      });
    }
  }

  function handleBackButton() {
    switch (activeTab) {
      case "second":
        setActiveTab("first");
        break;

      default:
        break;
    }
  }

  async function handleNextButton() {
    switch (activeTab) {
      case "first": {
        const isFirstFormValid = await form.trigger(["tickets"]);

        if (isFirstFormValid) {
          setActiveTab("second");
        }

        break;
      }

      case "second": {
        const isSecondFromValid = await form.trigger([
          "customer",
          "paymentMethod",
        ]);

        if (isSecondFromValid) {
          await handleBookEvent();
        }

        break;
      }

      default:
        break;
    }
  }

  async function handleBookEvent() {
    try {
      if (eventInfo.status !== EventStatusEnum.PUBLISHED) {
        throw new Error("Event is not published.");
      }

      if (eventInfo.isFree) {
        throw new Error("Event is free.");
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
        throw new Error("Booking for this event is already closed.");
      }

      const formValues = form.getValues();
      const parsedTickets = Object.entries(formValues.tickets)
        .map(([key, value]) => ({
          variant: key,
          quantity: value,
        }))
        .filter((ticket) => ticket.quantity > 0);

      const payload = {
        eventId: eventInfo.id,
        body: {
          tickets: parsedTickets,
          customer: formValues.customer,
          paymentMethod: formValues.paymentMethod,
        },
      };

      await createEventBooking(payload).unwrap();
      form.reset();
      setActiveTab("first");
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

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
      <Form {...form}>
        <form>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-lg">Book event</DialogTitle>
              <DialogDescription className="sr-only">
                Book event by admin without paying
              </DialogDescription>
            </DialogHeader>

            <Tabs value={activeTab}>
              <TabsContent value="first">
                <div className="space-y-2 max-h-70 overflow-y-auto">
                  {eventInfo.tickets.map((ticket, index) => {
                    const remainingTickets = ticket.total - ticket.sold;

                    return (
                      <div
                        key={index}
                        className="border p-4 rounded-lg space-y-2"
                      >
                        <div className="flex justify-between gap-2 items-start">
                          <div className="flex flex-col">
                            <h5 className="font-medium">{ticket.variant}</h5>
                            <h4 className="text-xl font-bold">
                              {eventInfo.currency
                                ? getCurrencySymbol(eventInfo.currency)
                                : ""}
                              {ticket.price}
                            </h4>
                          </div>

                          <Badge variant="outline" className="rounded-full">
                            <TicketIcon />
                            {remainingTickets}
                          </Badge>
                        </div>

                        <div className="flex gap-4 items-end justify-between">
                          <p className="text-sm text-muted-foreground">
                            Quantity
                          </p>
                          <div className="flex gap-4 items-center">
                            <Button
                              size="icon"
                              type="button"
                              variant="outline"
                              disabled={
                                !bookedTickets[ticket.variant] ||
                                bookedTickets[ticket.variant] === 0
                              }
                              onClick={() =>
                                handleUpdateQuantity("remove", ticket.variant)
                              }
                            >
                              <MinusIcon />
                            </Button>

                            <p className="font-semibold">
                              {bookedTickets[ticket.variant] ?? "0"}
                            </p>

                            <Button
                              size="icon"
                              type="button"
                              variant="outline"
                              disabled={
                                totalTickets >= 10 ||
                                bookedTickets[ticket.variant]! >=
                                  remainingTickets
                              }
                              onClick={() =>
                                handleUpdateQuantity("add", ticket.variant)
                              }
                            >
                              <PlusIcon />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {!!form.formState.errors.tickets && (
                    <p className="text-destructive text-sm">
                      Please add at least one ticket to proceed.
                    </p>
                  )}

                  {totalTickets > 0 && (
                    <div className="flex justify-between gap-2 items-center w-full">
                      <div>
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="text-sm text-muted-foreground">
                          ({totalTickets} tickets)
                        </p>
                      </div>

                      <h5 className="text-2xl font-extrabold">
                        {eventInfo.currency
                          ? getCurrencySymbol(eventInfo.currency)
                          : ""}
                        {roundOffFractionalNumber(totalAmount, 2)}
                      </h5>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="second" className="grid grid-cols-1 gap-4">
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

                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Method</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {eventBookingPaymentMethods.map((option) => {
                            return (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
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
              </TabsContent>
            </Tabs>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleBackButton}
                disabled={activeTab === "first"}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNextButton}
                disabled={isFormSubmitting}
                className="flex-1"
              >
                {isFormSubmitting ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : activeTab === "first" ? (
                  "Next"
                ) : (
                  "Book Event"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Form>
    </Dialog>
  );
}
