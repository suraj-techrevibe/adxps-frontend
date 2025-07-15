"use client";

import Link from "next/link";
import { toast } from "sonner";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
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
  generalInquiryFormSchema,
  GeneralInquiryFormValues,
} from "@/schemas/general-inquiry-schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/ui/phone-input";
import { submitGeneralInquiry } from "@/services/general-inquiry-service";

export function GeneralInquiryForm() {
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);
  const form = useForm<GeneralInquiryFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(generalInquiryFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  async function handleFormSubmit(values: GeneralInquiryFormValues) {
    try {
      setIsFormSubmitting(true);
      await submitGeneralInquiry(values);
      toast.success("Submit general inquiry successfully");
      form.reset();
    } catch (error) {
      console.log(error);
      toast.error("Failed to submit general inquiry");
    } finally {
      setIsFormSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full items-start"
        onSubmit={form.handleSubmit(handleFormSubmit)}
      >
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First name</FormLabel>
              <FormControl>
                <Input placeholder="Enter first name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last name</FormLabel>
              <FormControl>
                <Input placeholder="Enter last name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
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

        <FormField
          control={form.control}
          name="email"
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
          name="notes"
          control={form.control}
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>How can we help?</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Leave comments"
                  className="resize-none"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 justify-end col-span-1 sm:col-span-2">
          <Link prefetch={false} href="/">
            <Button type="button" variant="outline">
              Go to Home
            </Button>
          </Link>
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
