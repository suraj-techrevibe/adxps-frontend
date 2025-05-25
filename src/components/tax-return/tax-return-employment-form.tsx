"use client";

import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { useFormContext } from "react-hook-form";
import { TaxReturnFormValues } from "@/schemas/tax-return-schema";

export function TaxReturnEmploymentForm() {
  const form = useFormContext<TaxReturnFormValues>();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Employment Information</CardTitle>
        <CardDescription>
          Please provide your current employment details to assist with tax and
          income assessment.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="employment.taxFileNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tax file number</FormLabel>
              <FormControl>
                <Input placeholder="Enter tax file number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="employment.numberOfJobsOnTax"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of jobs on tax</FormLabel>
              <FormControl>
                <Input placeholder="Enter number of jobs" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="employment.receivesIncomeOnABN"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Do you have income on ABN?</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.watch("employment.receivesIncomeOnABN") === "yes" && (
          <FormField
            control={form.control}
            name="employment.abnIncome"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total income on ABN</FormLabel>
                <FormControl>
                  <Input placeholder="Enter amount" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
      </CardContent>
    </Card>
  );
}
