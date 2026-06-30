"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, ChevronRight, Settings2, X } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";

import {
  taxCalulatorFormSchema,
  TaxCalulatorFormValues,
} from "@/schemas/tax-calculator-form";
import { calculateTaxRefund, TaxCalculationResult } from "@/helpers/calculate-tax-refund";

export function TaxCalculatorForm() {
  const [calculationResult, setCalculationResult] = useState<TaxCalculationResult | null>(null);
  const [showAdvancedModal, setShowAdvancedModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);

  const form = useForm<TaxCalulatorFormValues>({
    resolver: zodResolver(taxCalulatorFormSchema),
    defaultValues: {
      grossAnnualIncome: "",
      totalTaxWithheld: "",
      residency: "resident",
      medicareStatus: "full_exempt",
      businessIncome: "",
      totalDeduction: "",
      otherIncome: "",
      otherOffsets: "",
    },
  });

  function handleFormSubmit(values: TaxCalulatorFormValues) {
    const result = calculateTaxRefund(values);
    setCalculationResult(result);
    setShowResultsModal(true);
  }

  function formatValue(value: number): string {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  const advancedValues = form.watch(["businessIncome", "otherIncome", "totalDeduction", "otherOffsets"]);
  const hasAdvancedValues = advancedValues.some((v) => v !== "" && v !== "0");

  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl mx-auto">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-6 p-6 rounded-2xl bg-transparent"
        >
          {/* Header */}
          <div className="flex flex-col gap-1 border-b border-border pb-4">
            <p className="font-bold text-xs uppercase tracking-wider" style={{ color: "#F5A623" }}>
              2025 Income Tax &middot; Calculator
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              See what your refund could look like.
            </h2>
          </div>

          {/* PRIMARY FIELDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="grossAnnualIncome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold">Gross annual income before tax</FormLabel>
                  <FormControl>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                      <Input type="number" placeholder="10,000" className="pl-7 bg-background" {...field} />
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
                  <FormLabel className="text-xs font-semibold">Total tax with held</FormLabel>
                  <FormControl>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                      <Input type="number" placeholder="10,000" className="pl-7 bg-background" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* ADVANCED OPTIONS TOGGLE */}
          <button
            type="button"
            onClick={() => setShowAdvancedModal(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors w-fit"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Advanced options
            {hasAdvancedValues && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary">
                Active
              </span>
            )}
          </button>

          {/* MEDICARE LEVY */}
          <FormField
            control={form.control}
            name="medicareStatus"
            render={({ field }) => (
              <div className="flex flex-col gap-1.5">
                <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  Medicare Levy
                </FormLabel>
                <div className="flex gap-1.5">
                  {[["standard", "Standard 2%"], ["full_exempt", "Full Exempt"]].map(([v, lbl]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => field.onChange(v)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                        field.value === v
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            )}
          />

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full font-semibold shadow-xs">
            Let&apos;s Find Out <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          {/* View last results link */}
          {calculationResult && (
            <button
              type="button"
              onClick={() => setShowResultsModal(true)}
              className="text-xs text-center text-primary font-semibold hover:underline transition-all"
            >
              View last results &rarr;
            </button>
          )}
        </form>
      {/* ── ADVANCED OPTIONS MODAL ── */}
      {showAdvancedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setShowAdvancedModal(false)}
        >
          <div
            className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <p className="font-bold text-xs uppercase tracking-wider mb-0.5" style={{ color: "#F5A623" }}>
                  Advanced Options
                </p>
                <h3 className="text-base font-bold text-foreground">Additional income &amp; deductions</h3>
              </div>
              <button
                onClick={() => setShowAdvancedModal(false)}
                className="h-8 w-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
              >
                <X className="h-4 w-4 text-foreground" />
              </button>
            </div>

            {/* Modal body */}
            <div className="flex flex-col gap-5 p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="businessIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Business / sole trader income</FormLabel>
                      <FormControl>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                          <Input type="number" placeholder="10000" className="pl-7 bg-background" {...field} />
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
                          <Input type="number" placeholder="2000" className="pl-7 bg-background" {...field} />
                        </div>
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
                      <FormLabel className="text-xs font-semibold">Total deductions</FormLabel>
                      <FormControl>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                          <Input type="number" placeholder="5000" className="pl-7 bg-background" {...field} />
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
                          <Input type="number" placeholder="0" className="pl-7 bg-background" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* <div className="p-3 rounded-lg border border-border bg-muted/10 text-[11px] text-muted-foreground flex gap-2 items-start">
                <HelpCircle className="h-4 w-4 shrink-0 text-muted-foreground/80 mt-0.5" />
                <span>Medicare Levy: 2% of taxable income. Phase-in threshold: $26,000 (single). Full levy applies above $32,500.</span>
              </div> */}
            </div>

            {/* Modal footer */}
            <div className="flex justify-end gap-3 p-5 border-t border-border">
              <Button type="button" onClick={() => setShowAdvancedModal(false)} className="font-semibold">
                Done
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── RESULTS MODAL ── */}
      {showResultsModal && calculationResult && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setShowResultsModal(false)}
        >
          <div
            className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <p className="font-bold text-xs uppercase tracking-wider" style={{ color: "#F5A623" }}>
                  Tax Breakdown
                </p>
                <h3 className="text-base font-bold text-foreground">Calculated Result</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                  Resident &middot; FY 2025-26
                </span>
                <button
                  onClick={() => setShowResultsModal(false)}
                  className="h-8 w-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
                >
                  <X className="h-4 w-4 text-foreground" />
                </button>
              </div>
            </div>

            {/* Results table - 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border text-sm">
              <div className="flex flex-col divide-y divide-border">
                <div className="flex justify-between items-center p-3 px-5">
                  <span className="text-muted-foreground">Gross employment income</span>
                  <span className="font-medium">{formatValue(calculationResult.grossEmploymentIncome)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/5">
                  <span className="text-muted-foreground">+ Business income</span>
                  <span className="font-medium">{formatValue(calculationResult.businessIncome)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5">
                  <span className="text-muted-foreground">+ Other income</span>
                  <span className="font-medium">{formatValue(calculationResult.otherIncome)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/5">
                  <span className="text-muted-foreground">&ndash; Deductions</span>
                  <span className="font-medium">{formatValue(calculationResult.totalDeductions)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/10 font-bold border-y border-border">
                  <span className="text-foreground">Taxable income</span>
                  <span className="text-foreground">{formatValue(calculationResult.taxableIncome)}</span>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-border">
                <div className="flex justify-between items-center p-3 px-5">
                  <span className="text-muted-foreground">Income tax (bracket)</span>
                  <span className="font-semibold text-destructive">{formatValue(calculationResult.incomeTax)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/5">
                  <span className="text-muted-foreground">Low Income Tax Offset (LITO)</span>
                  <span className="font-semibold text-emerald-600">
                    {calculationResult.lito > 0 ? `-${formatValue(calculationResult.lito)}` : "$0"}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 px-5">
                  <span className="text-muted-foreground">Other offsets</span>
                  <span className="font-semibold text-emerald-600">$0</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/5">
                  <span className="text-muted-foreground">Medicare Levy</span>
                  <span className="font-semibold text-destructive">{formatValue(calculationResult.medicareLevy)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5 bg-muted/10 font-bold border-y border-border">
                  <span className="text-foreground">Total tax liability</span>
                  <span className="text-foreground">{formatValue(calculationResult.totalTaxLiability)}</span>
                </div>
                <div className="flex justify-between items-center p-3 px-5">
                  <span className="text-muted-foreground">&ndash; PAYG tax withheld</span>
                  <span className="font-semibold text-emerald-600">{formatValue(calculationResult.totalTaxWithheld)}</span>
                </div>
                {calculationResult.balance >= 0 ? (
                  <div className="flex justify-between items-center p-3 px-5 bg-emerald-500/10 font-bold text-base border-t border-border">
                    <span className="text-emerald-800 dark:text-emerald-400">Estimated refund</span>
                    <span className="text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      {formatValue(calculationResult.balance)} refund
                    </span>
                  </div>
                ) : (
                  <div className="flex justify-between items-center p-3 px-5 bg-destructive/10 font-bold text-base border-t border-border">
                    <span className="text-destructive">Amount owed to ATO</span>
                    <span className="text-destructive">
                      {formatValue(Math.abs(calculationResult.balance))} owed
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Stats bar */}
            <div className="flex justify-around bg-primary/90 px-3 py-4 flex-wrap gap-2">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-base font-extrabold text-primary-foreground">
                  {calculationResult.effectiveRate.toFixed(2)}%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/60">
                  Effective rate
                </span>
              </div>
              <div className="w-px bg-primary-foreground/15 self-stretch" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-base font-extrabold text-primary-foreground">
                  {formatValue(calculationResult.totalTaxLiability)}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/60">
                  Total tax
                </span>
              </div>
              <div className="w-px bg-primary-foreground/15 self-stretch" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-base font-extrabold text-primary-foreground">
                  {formatValue(calculationResult.net)}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/60">
                  After-tax income
                </span>
              </div>
            </div>

            {/* Action card */}
            <div className="p-5 border-t border-border">
              <Card className="w-full shadow-none border-border">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm font-semibold">
                    {calculationResult.balance >= 0
                      ? "Good news! Maximize your refund by claiming legitimate expenses."
                      : "Don't worry! Reduce this amount by claiming eligible deductions."}
                  </CardTitle>
                  <CardDescription className="text-xs mt-1">
                    For personalized solutions from our expert tax agents, fill out the &apos;File Your Tax&apos; form or book an expert directly.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex gap-3 p-4 pt-2">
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

              <button
                type="button"
                onClick={() => setShowResultsModal(false)}
                className="mt-3 w-full text-xs text-center text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                Close &amp; recalculate
              </button>
            </div>
          </div>
        </div>
      )}
  </Form>
    </div>
  );
}
