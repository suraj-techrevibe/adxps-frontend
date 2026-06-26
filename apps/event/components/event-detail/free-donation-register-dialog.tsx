"use client";

import React from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";

import {
  freeDonationRegisterFormSchema,
  FreeDonationRegisterFormValues,
} from "@/schemas/free-donation-register-form";
import { useDonateToEventMutation } from "@/store/api/eventApi";
import { EventInfo } from "@workspace/types/event";

type FreeDonationRegisterDialogProps = {
  eventInfo: EventInfo;
  isDialogOpen: boolean;
  handleChangeDialog: (value: boolean) => void;
};

export function FreeDonationRegisterDialog({
  eventInfo,
  isDialogOpen,
  handleChangeDialog,
}: FreeDonationRegisterDialogProps) {
  const [donateToEvent, { isLoading: isFormSubmitting }] =
    useDonateToEventMutation();

  const form = useForm<FreeDonationRegisterFormValues>({
    mode: "onSubmit",
    defaultValues: {
      ticketVariant: "",
      donor: {
        name: "",
        email: "",
        phone: "",
      },
    },
    resolver: zodResolver(freeDonationRegisterFormSchema),
  });

  async function handleSubmit(formValues: FreeDonationRegisterFormValues) {
    try {
      const res = await donateToEvent({
        slug: eventInfo.slug,
        body: {
          amount: 0,
          currency: eventInfo.currency || "AUD",
          donor: formValues.donor,
          ticketVariant: formValues.ticketVariant,
        },
      }).unwrap();

      form.reset();
      handleChangeDialog(false);

      if (res.success) {
        toast.success("Registration successful! Check your email for the ticket.");
      } else {
        toast.success("Registration submitted successfully.");
      }
    } catch (error: unknown) {
      let errorMessage = "Failed to register. Please try again.";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg">Free Registration</DialogTitle>
          <DialogDescription className="sr-only">
            Register for free with your details
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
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
                        {eventInfo.tickets.map((ticket) => (
                          <SelectItem
                            key={ticket.variant}
                            value={ticket.variant}
                            disabled={
                              ticket.isLimited && ticket.sold >= ticket.total
                            }
                          >
                            {ticket.variant}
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
                name="donor.name"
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
                name="donor.email"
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
                name="donor.phone"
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
                    "Register Free"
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
