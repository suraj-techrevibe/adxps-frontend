"use client";

import React from "react";
import Link from "next/link";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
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
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { PhoneInput } from "@workspace/ui/components/phone-input";

import { classGoals } from "@/constants/class-goals";
import { classModes } from "@/constants/class-modes";
import { classServices } from "@/constants/class-services";
import { InstructorBookingFormValues } from "@/schemas/instructor-booking-form";

export function InstructorBookingThirdForm() {
  const form = useFormContext<InstructorBookingFormValues>();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full items-start max-w-2xl">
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
            <FormLabel>Which service are you interested in?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {classServices.map((option) => {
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
        control={form.control}
        name="desiredScore"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>What&apos;s your desired score?</FormLabel>
            <FormControl>
              <Input placeholder="Enter your desired score" {...field} />
            </FormControl>
            <FormDescription>
              (e.g., 65+ in PTE, Band 7 in IELTS, etc.)
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="goal"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>
              What&apos;s the main goal for achieving your desired score?
            </FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full truncate">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {classGoals.map((option) => {
                  return (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <FormDescription>
              Understanding your goal helps our expert team provide the most
              effective support for your journey — whether it&apos;s PR,
              university, or personal growth!
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="classMode"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>How would you like to attend your class?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full truncate">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {classModes.map((option) => {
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
            <FormLabel>Any additional information or questions?</FormLabel>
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
