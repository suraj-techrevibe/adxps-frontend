"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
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
  taxCalulatorFormSchema,
  TaxCalulatorFormValues,
} from "@/schemas/tax-return-schema";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function TaxReturnCalculatorForm() {
  const [areAdvancedOptionsOpen, setAreAdvancedOptionsOpen] =
    useState<boolean>(false);
  const form = useForm<TaxCalulatorFormValues>({
    resolver: zodResolver(taxCalulatorFormSchema),
    defaultValues: {
      grossAnnualIncome: "",
      totalTaxWithheld: "",
      reportableEmployerSuperContribution: "",
      reportableFringeBenefit: "",
      otherIncome: "",
      totalDeduction: "",
      existingHelpHecsBalance: "",
    },
  });

  function calculateIncomeTax(values: TaxCalulatorFormValues) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(calculateIncomeTax)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-1">
          <p className="font-bold text-sm">2025 Income Tax · Calculator</p>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            See what your refund could look like.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <FormField
            control={form.control}
            name="grossAnnualIncome"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your gross annual income before tax</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    placeholder="$10,000"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="totalTaxWithheld"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your total tax withheld</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="$10,000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Collapsible
          open={areAdvancedOptionsOpen}
          onOpenChange={setAreAdvancedOptionsOpen}
        >
          <div className="flex gap-2 items-center">
            <p className="text-sm font-semibold">Advanced options</p>
            <CollapsibleTrigger asChild>
              {areAdvancedOptionsOpen ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : (
                <ChevronDownIcon className="h-4 w-4" />
              )}
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start mt-6">
            <FormField
              control={form.control}
              name="reportableEmployerSuperContribution"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reportable employer super contributions</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$10,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reportableFringeBenefit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reportable fringe benefits</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$10,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="otherIncome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other income</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$10,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="totalDeduction"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your total deductions</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$10,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="existingHelpHecsBalance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Existing HELP/HECS balance</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$10,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CollapsibleContent>
        </Collapsible>

        <Button size="lg" className="w-fit">
          Let's find out
        </Button>
      </form>
    </Form>
  );
}
