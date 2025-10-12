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
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { PhoneInput } from "@/components/ui/phone-input";
import { ConsultAppointmentBookingFormValues } from "@/schemas/consult-schema";
import { consultAppointmentServices } from "@/constants/consult/consult-appointment-services";

export function ConsultAppointmentBookingThirdForm() {
  const form = useFormContext<ConsultAppointmentBookingFormValues>();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full items-start">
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
        control={form.control}
        name="address"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>Address</FormLabel>
            <FormControl>
              <Input placeholder="Enter address" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="service"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>Service</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {consultAppointmentServices.map((option) => {
                  return (
                    <SelectItem key={option} value={option}>
                      {option}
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

      <FormField
        name="hasAgreed"
        control={form.control}
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2 flex items-start gap-4 my-2">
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
                href="/consult/terms-of-service"
                className="text-primary hover:underline"
              >
                terms of service
              </Link>{" "}
              as well as the{" "}
              <Link
                prefetch={false}
                href="/consult/privacy-policy"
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
