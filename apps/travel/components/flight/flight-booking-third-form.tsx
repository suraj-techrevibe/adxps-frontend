"use client";

import React from "react";
import Link from "next/link";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Textarea } from "@workspace/ui/components/textarea";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { FieldBox } from "@workspace/ui/components/field-box";

import { FlightBookingFormValues } from "@/schemas/flight-booking-form";

export function FlightBookingThirdForm() {
  const form = useFormContext<FlightBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4 px-0.5">
      <FormField
        name="notes"
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <FieldBox label="Notes">
              <FormControl>
                <Textarea
                  placeholder="Enter notes"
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

      <FormField
        name="hasAgreed"
        control={form.control}
        render={({ field }) => (
          <FormItem className="flex items-start gap-4 my-2">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <FormLabel className="block">
              I hereby acknowledge and agree to all the{" "}
              <Link
                prefetch={false}
                href="/terms-of-service"
                className="text-primary hover:underline"
              >
                terms of service
              </Link>{" "}
              as well as the{" "}
              <Link
                prefetch={false}
                href="/privacy-policy"
                className="text-primary hover:underline"
              >
                privacy policy
              </Link>
              .
            </FormLabel>
          </FormItem>
        )}
      />
    </div>
  );
}
