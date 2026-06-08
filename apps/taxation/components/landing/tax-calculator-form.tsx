"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@workspace/ui/components/collapsible";
import { Input } from "@workspace/ui/components/input";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Button } from "@workspace/ui/components/button";

import {
  taxCalulatorFormSchema,
  TaxCalulatorFormValues,
} from "@/schemas/tax-calculator-form";
import { calculateTaxRefund } from "@/helpers/calculate-tax-refund";

export function TaxCalculatorForm() {
  const [areAdvancedOptionsOpen, setAreAdvancedOptionsOpen] =
    useState<boolean>(false);
  const [isResultShown, setIsResultShown] = useState<boolean>(false);
  const [totalTaxReturn, setTotalTaxReturn] = useState<number>(0);

  const form = useForm<TaxCalulatorFormValues>({
    resolver: zodResolver(taxCalulatorFormSchema),
    defaultValues: {
      grossAnnualIncome: "",
      totalTaxWithheld: "",
      totalDeduction: "",
      businessIncome: "",
      reportableEmployerSuperContribution: "",
      otherIncome: "",
      medicareExempt: false as boolean,
    },
  });

  function handleFormSubmit(values: TaxCalulatorFormValues) {
    const result = calculateTaxRefund(values);
    setTotalTaxReturn(result);
    setIsResultShown(true);
  }

  if (isResultShown) {
    return (
      <div className="flex flex-col gap-6 items-center">
        <div className="flex flex-col gap-4 items-center">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-center">
            Your estimated tax return is:
          </h2>
          <div
            className={`flex gap-1 items-center ${
              totalTaxReturn < 0 ? "text-red-600" : "text-emerald-600"
            }`}
          >
            <h3 className="text-4xl font-black scroll-m-20 tracking-tight">
              $
            </h3>
            <h1 className="text-6xl font-black scroll-m-20 tracking-tight">
              {totalTaxReturn.toFixed(2)}
            </h1>
          </div>
        </div>

        <Button variant="ghost" onClick={() => setIsResultShown(false)}>
          Calculate again
        </Button>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>
              {totalTaxReturn >= 0
                ? "Good news! You might be able to maximize your refund by claiming legitimate expenses and more."
                : "Don’t worry! You can reduce this accounts payable by claiming some legitimate expenses."}
            </CardTitle>
            <CardDescription>
              For personalized solutions from our expert tax agents, feel free
              to reach out! Simply fill out the &apos;File Your Tax&apos; form
              or the &apos;Book an Expert&apos; form directly on our website.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex gap-2">
            <Link prefetch={false} href="/file-tax">
              <Button>File your tax</Button>
            </Link>
            <Link prefetch={false} href="/book-expert">
              <Button variant="outline">Book an expert</Button>
            </Link>
          </CardFooter>
        </Card>

        <div className="flex md:hidden flex-col gap-2 mt-2">
          <p className="font-semibold text-sm">Important Information</p>
          <p className="text-sm text-muted-foreground">
            This calculator provides an estimate of your tax return for the
            financial year 2024–2025, covering income earned between 1 July 2024
            and 30 June 2025. It is updated annually in line with the Australian
            Taxation Office&apos;s Pay As You Go (PAYG) schedules.
          </p>
          <p className="text-sm text-muted-foreground">
            Please note that the results are only estimates. For an accurate
            summary of your tax return, feel free to contact us—our tax
            accountants are here to guide you through the refund process
            smoothly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-1">
          <p className="font-bold text-sm">
            2024 Income Tax &middot; Calculator
          </p>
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
                <FormLabel>Gross annual income before tax</FormLabel>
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
                <FormLabel>Total tax withheld</FormLabel>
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

          <CollapsibleContent className="flex flex-col gap-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <FormField
                control={form.control}
                name="businessIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business income</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="$10,000" {...field} />
                    </FormControl>
                    <FormDescription>Total ABN/Freelance income</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="totalDeduction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total deductions</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="$10,000" {...field} />
                    </FormControl>
                    <FormDescription>
                      Business/Other claimable expenses
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                name="otherIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Other income (eg: Prizes, Grants, etc.)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="$10,000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="medicareExempt"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="font-normal cursor-pointer text-sm">
                    I am exempt from medicare levy
                  </FormLabel>
                </FormItem>
              )}
            />
          </CollapsibleContent>
        </Collapsible>

        <Button type="submit" size="default" className="w-fit">
          Let&apos;s find out
        </Button>
      </form>
    </Form>
  );
}
