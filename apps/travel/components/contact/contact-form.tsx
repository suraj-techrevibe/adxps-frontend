"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Input } from "@workspace/ui/components/input";
import { Icons } from "@workspace/ui/components/icons";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Textarea } from "@workspace/ui/components/textarea";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { FieldBox } from "@workspace/ui/components/field-box";

import { useSubmitTravelInquiryMutation } from "@/store/api/inquiry-api";
import { contactFormSchema, ContactFormValues } from "@/schemas/contact-form";

const purposeOptions = [
  "My flight bookings",
  "Hot flight deals",
  "More travel packages",
  "Inquiry on my travel visa",
  "Other",
];

type ContactFormProps = {
  searchOptions: {
    purpose?: string;
  };
};

export function ContactForm({ searchOptions }: ContactFormProps) {
  const [submitTravelInquiry, { isLoading: isFormSubmitting }] =
    useSubmitTravelInquiryMutation();

  const form = useForm<ContactFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      purpose:
        searchOptions.purpose && purposeOptions.includes(searchOptions.purpose)
          ? searchOptions.purpose
          : "",
      notes: "",
    },
  });

  async function handleFormSubmit(values: ContactFormValues) {
    try {
      await submitTravelInquiry(values).unwrap();
      toast.success("Submit general inquiry successfully");
      form.reset();
    } catch {
      toast.error("Failed to submit general inquiry");
    }
  }

  return (
    <Form {...form}>
      <form
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full items-start max-w-2xl"
        onSubmit={form.handleSubmit(handleFormSubmit)}
      >
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FieldBox label="First name">
                <FormControl>
                  <Input
                    placeholder="Enter first name"
                    {...field}
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                  />
                </FormControl>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FieldBox label="Last name">
                <FormControl>
                  <Input
                    placeholder="Enter last name"
                    {...field}
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                  />
                </FormControl>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FieldBox label="Phone">
                <FormControl>
                  <PhoneInput
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Enter phone number"
                    defaultCountry="AU"
                    className="w-full border-0 shadow-none focus-visible:ring-0"
                  />
                </FormControl>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FieldBox label="Email">
                <FormControl>
                  <Input
                    placeholder="Enter email"
                    {...field}
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                  />
                </FormControl>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="purpose"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FieldBox label="Reason for inquiry">
                <Select
                  key={field.value}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <FormControl>
                    <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {purposeOptions.map((option) => {
                      return (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="notes"
          control={form.control}
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FieldBox label="How can we help?">
                <FormControl>
                  <Textarea
                    placeholder="Leave comments"
                    className="resize-none border-0 shadow-none p-0 focus-visible:ring-0 bg-transparent"
                    rows={5}
                    {...field}
                  />
                </FormControl>
              </FieldBox>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 justify-end col-span-1 sm:col-span-2">
          <Button type="submit" className="w-24">
            {isFormSubmitting ? (
              <Icons.spinner className="w-4 h-4 animate-spin" />
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
