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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Textarea } from "@workspace/ui/components/textarea";
import { Checkbox } from "@workspace/ui/components/checkbox";

import { PackageBookingFormValues } from "@/schemas/package-booking-form";

export function PackageBookingThirdForm() {
  const form = useFormContext<PackageBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4">
      <FormField
        control={form.control}
        name="includeAirportPickup"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Do you require airport pickup?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="includeHotelBooking"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Do you require hotel booking?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        name="notes"
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Notes</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Enter notes"
                className="resize-none"
                rows={5}
                {...field}
              />
            </FormControl>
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
                href="/travel/terms-of-service"
                className="text-primary hover:underline"
              >
                terms of service
              </Link>{" "}
              as well as the{" "}
              <Link
                prefetch={false}
                href="/travel/privacy-policy"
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
