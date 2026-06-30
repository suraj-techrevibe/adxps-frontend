"use client";

import React from "react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { FieldBox } from "@workspace/ui/components/field-box";

import { FlightBookingFormValues } from "@/schemas/flight-booking-form";

export function FlightBookingFirstForm() {
  const form = useFormContext<FlightBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4 px-0.5">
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
    </div>
  );
}
