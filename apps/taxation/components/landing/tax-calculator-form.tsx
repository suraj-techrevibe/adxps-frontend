"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";

import {
  taxCalulatorFormSchema,
  TaxCalulatorFormValues,
} from "@/schemas/tax-calculator-form";
import { calculateTaxRefund, TaxCalculationResult } from "@/helpers/calculate-tax-refund";

export function TaxCalculatorForm() {
  const [calculationResult, setCalculationResult] = useState<TaxCalculationResult | null>(null);

  const form = useForm<TaxCalulatorFormValues>({
    resolver: zodResolver(taxCalulatorFormSchema),
    defaultValues: {
      grossAnnualIncome: "",
      totalTaxWithheld: "",
      businessIncome: "",
      totalDeduction: "",
      otherIncome: "",
      otherOffsets: "",
      medicareExempt: false,
    },
  });

  function handleFormSubmit(values: TaxCalulatorFormValues) {
    const result = calculateTaxRefund(values);
    setCalculationResult(result);
  }

  function formatValue(value: number): string {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-6 p-6 rounded-2xl border border-border bg-card shadow-sm"
        >
          {/* Header */}
          <div className="flex flex-col gap-1 border-b border-border pb-4">
            <p className="font-bold text-xs uppercase tracking-wider text-muted-foreground">
              Australian Tax Return &middot; FY 2025-2026
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Calculate your estimated refund
            </h2>
          </div>

          {/* INCOME SECTION */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Income</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="grossAnnualIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold">Gross employment income</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="55000"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="businessIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold">Business / sole trader income</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="10000"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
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
                    <FormLabel className="text-xs font-semibold">Other income (interest, dividends, etc.)</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="2000"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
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
                    <FormLabel className="text-xs font-semibold">Total tax withheld (from PAYG)</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="12000"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* DEDUCTIONS SECTION */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Deductions & Offsets</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="totalDeduction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold">Total deductions</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="5000"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="otherOffsets"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold">LMITO / other offsets</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input
                          type="number"
                          placeholder="0"
                          className="pl-7 bg-background"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* MEDICARE LEVY SECTION */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-border/60 pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Medicare Levy</span>
            </div>
            
            <FormField
              control={form.control}
              name="medicareExempt"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-lg border border-border p-3 bg-muted/30">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="leading-none cursor-pointer select-none" onClick={() => field.onChange(!field.value)}>
                    <FormLabel className="text-xs font-semibold text-foreground cursor-pointer">
                      I am international students ( visa subclass 500 or 485 )
                    </FormLabel>
                  </div>
                </FormItem>
              )}
            />

            <div className="p-3 rounded-lg border border-border bg-muted/10 text-[11px] text-muted-foreground flex gap-2 items-start">
              <HelpCircle className="h-4 w-4 shrink-0 text-muted-foreground/80 mt-0.5" />
              <span>
                Medicare Levy: 2% of taxable income. Phase-in threshold: $26,000 (single). Full levy applies above $32,500.
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full sm:w-auto font-semibold shadow-xs">
            <Calculator className="mr-2 h-4 w-4" /> Let&apos;s find out
          </Button>
        </form>
      </Form>

      {/* TAX BREAKDOWN SECTION */}
      {calculationResult && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tax Breakdown</span>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
            {/* Header */}
            <div className="flex justify-between items-center p-4 bg-muted/20 border-b border-border">
              <span className="text-xs font-bold uppercase tracking-wider text-foreground">Calculated Result</span>
              <span className="text-[11px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                Resident &middot; FY 2025-26
              </span>
            </div>

            {/* Content Table */}
            <div className="flex flex-col divide-y divide-border text-sm">
              <div className="flex justify-between items-center p-3 px-4">
                <span className="text-muted-foreground">Gross employment income</span>
                <span className="font-medium">{formatValue(calculationResult.grossEmploymentIncome)}</span>
              </div>
              <div className="flex justify-between items-center p-3 px-4 bg-muted/5">
                <span className="text-muted-foreground">+ Business income</span>
                <span className="font-medium">{formatValue(calculationResult.businessIncome)}</span>
              </div>
              <div className="flex justify-between items-center p-3 px-4">
                <span className="text-muted-foreground">+ Other income</span>
                <span className="font-medium">{formatValue(calculationResult.otherIncome)}</span>
              </div>
              <div className="flex justify-between items-center p-3 px-4 bg-muted/5">
                <span className="text-muted-foreground">&ndash; Deductions</span>
                <span className="font-medium">{formatValue(calculationResult.totalDeductions)}</span>
              </div>

              {/* Taxable Income Row */}
              <div className="flex justify-between items-center p-3 px-4 bg-muted/10 font-bold border-y border-border">
                <span className="text-foreground">Taxable income</span>
                <span className="text-foreground">{formatValue(calculationResult.taxableIncome)}</span>
              </div>

              <div className="flex justify-between items-center p-3 px-4">
                <span className="text-muted-foreground">Income tax (bracket)</span>
                <span className="font-semibold text-destructive">{formatValue(calculationResult.incomeTax)}</span>
              </div>
              <div className="flex justify-between items-center p-3 px-4 bg-muted/5">
                <span className="text-muted-foreground">Low Income Tax Offset (LITO)</span>
                <span className="font-semibold text-emerald-600">
                  {calculationResult.lito > 0 ? `-${formatValue(calculationResult.lito)}` : "$0"}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 px-4">
                <span className="text-muted-foreground">LMITO / other offsets</span>
                <span className="font-semibold text-emerald-600">
                  {calculationResult.otherOffsets > 0 ? `-${formatValue(calculationResult.otherOffsets)}` : "$0"}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 px-4 bg-muted/5">
                <span className="text-muted-foreground">Medicare Levy</span>
                <span className="font-semibold text-destructive">{formatValue(calculationResult.medicareLevy)}</span>
              </div>

              {/* Total Tax Liability Row */}
              <div className="flex justify-between items-center p-3 px-4 bg-muted/10 font-bold border-y border-border">
                <span className="text-foreground">Total tax liability</span>
                <span className="text-foreground">{formatValue(calculationResult.totalTaxLiability)}</span>
              </div>

              <div className="flex justify-between items-center p-3 px-4">
                <span className="text-muted-foreground">&ndash; PAYG tax withheld</span>
                <span className="font-semibold text-emerald-600">{formatValue(calculationResult.totalTaxWithheld)}</span>
              </div>

              {/* Final Balance Footer */}
              {calculationResult.balance >= 0 ? (
                <div className="flex justify-between items-center p-4 px-4 bg-emerald-500/10 font-bold text-base border-t border-border">
                  <span className="text-emerald-800 dark:text-emerald-400">Estimated refund</span>
                  <span className="text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    {formatValue(calculationResult.balance)} refund
                  </span>
                </div>
              ) : (
                <div className="flex justify-between items-center p-4 px-4 bg-destructive/10 font-bold text-base border-t border-border">
                  <span className="text-destructive">Amount owed to ATO</span>
                  <span className="text-destructive">
                    {formatValue(Math.abs(calculationResult.balance))} owed
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action cards after calculation */}
          <Card className="w-full">
            <CardHeader className="p-4 sm:p-6 pb-2">
              <CardTitle className="text-base sm:text-lg">
                {calculationResult.balance >= 0
                  ? "Good news! You might be able to maximize your refund by claiming legitimate expenses."
                  : "Don’t worry! You can reduce this amount owed by claiming eligible deductions."}
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm mt-1.5">
                For personalized solutions from our expert tax agents, feel free to reach out. Simply fill out the &apos;File Your Tax&apos; form or book an expert directly.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3 p-4 sm:p-6 pt-2">
              <Link prefetch={false} href="/file-tax" className="inline-flex">
                <Button size="sm" className="font-semibold">
                  File your tax <ChevronRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link prefetch={false} href="/book-expert" className="inline-flex">
                <Button size="sm" variant="outline" className="font-semibold">
                  Book an expert
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}

    </div>
  );
}
