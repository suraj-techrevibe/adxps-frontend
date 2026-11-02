"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

import {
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";
import { PhoneInput } from "@workspace/ui/components/phone-input";

import { cn } from "@workspace/ui/lib/utils";
import { genderOptions } from "@/constants/gender-options";
import { TaxFilingFormValues } from "@/schemas/tax-filing-form";
import { salutationOptions } from "@/constants/salutation-options";
import { australianStateOptions } from "@/constants/australian-state-options";
import { FieldBox } from "@/components/tax-filing/field-box";

export function TaxFilingFirstForm() {
  const form = useFormContext<TaxFilingFormValues>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Personal Information</p>
          <p className="text-muted-foreground text-sm">
            Provide your identification and personal information as requested.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Title">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select title" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {salutationOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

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
            name="middleName"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Middle name">
                  <FormControl>
                    <Input
                      placeholder="Enter middle name"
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
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Date of birth">
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="ghost"
                          className={cn(
                            "w-full p-0 h-auto text-left font-normal justify-start hover:bg-transparent",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "dd/MM/yyyy")
                          ) : (
                            <span>Select a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        captionLayout="dropdown"
                        selected={field.value ?? undefined}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        autoFocus
                      />
                    </PopoverContent>
                  </Popover>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Gender">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {genderOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Address Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your complete and accurate address details.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="address.streetAddress"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Street address">
                  <FormControl>
                    <Input
                      placeholder="Enter street address"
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
            name="address.city"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="City">
                  <FormControl>
                    <Input
                      placeholder="Enter city"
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
            name="address.state"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="State">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {australianStateOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address.postalCode"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Postal code">
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter postal code"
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
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Contact Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your up-to-date contact details to ensure effective
            communication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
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
      </div>
    </div>
  );
}
