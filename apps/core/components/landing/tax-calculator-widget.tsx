"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalculatorIcon, Settings2, X } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";

import {
  taxCalulatorFormSchema,
  TaxCalulatorFormValues,
} from "@/schemas/tax-calculator-form";
import { calculateTaxRefund, TaxCalculationResult } from "@/helpers/calculate-tax-refund";

function formatValue(value: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function TaxCalculatorWidget({
  accent,
  borderClassName,
}: {
  accent: string;
  borderClassName: string;
}) {
  const [calculationResult, setCalculationResult] = useState<TaxCalculationResult | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showResults, setShowResults] = useState(false);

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
    setShowResults(true);
  }

  const advancedValues = form.watch(["businessIncome", "otherIncome", "totalDeduction", "otherOffsets"]);
  const hasAdvancedValues = advancedValues.some((v) => v !== "" && v !== "0");

  return (
    <div className={cn("rounded-2xl border bg-white/70 p-4 text-slate-900 relative overflow-hidden", borderClassName)}>
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid size-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: accent }}
        >
          <CalculatorIcon className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[#19145d]">
            Tax Calculator
          </p>
          <p className="text-xs text-muted-foreground">
            2025-26 &middot; Estimate your Australian tax refund.
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid gap-3">
            <FormField
              control={form.control}
              name="grossAnnualIncome"
              render={({ field }) => (
                <div className="grid gap-1.5">
                  <FormLabel className="text-xs font-semibold text-muted-foreground">
                    Gross annual income before tax
                  </FormLabel>
                  <FormControl>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                      <Input type="number" placeholder="65000" className="pl-7 bg-background" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </div>
              )}
            />
            <FormField
              control={form.control}
              name="totalTaxWithheld"
              render={({ field }) => (
                <div className="grid gap-1.5">
                  <FormLabel className="text-xs font-semibold text-muted-foreground">
                    Total tax withheld
                  </FormLabel>
                  <FormControl>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                      <Input type="number" placeholder="12000" className="pl-7 bg-background" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </div>
              )}
            />

            {/* Medicare Levy */}
            <FormField
              control={form.control}
              name="medicareStatus"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5 pt-1">
                  <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Medicare Levy
                  </FormLabel>
                  <div className="flex gap-1.5">
                    {[["standard", "Standard 2%"], ["full_exempt", "Full Exempt"]].map(([v, lbl]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => field.onChange(v)}
                        className={cn(
                          "px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer",
                          field.value === v
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-muted text-muted-foreground"
                        )}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            />

            {/* Advanced Options trigger */}
            <button
              type="button"
              onClick={() => setShowAdvanced(true)}
              className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors w-fit pt-1"
            >
              <Settings2 className="h-3.5 w-3.5" />
              Advanced options
              {hasAdvancedValues && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary">
                  Active
                </span>
              )}
            </button>

            <Button type="submit" size="lg" className="w-full font-semibold shadow-xs" style={{ backgroundColor: accent }}>
              Let&apos;s Find Out <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </form>

      {/* Results */}
      {calculationResult && showResults && (
        <div className="mt-4 space-y-4 border-t border-border pt-4">
          <div className={cn(
            "rounded-xl p-4 text-center",
            calculationResult.balance >= 0 ? "bg-emerald-50" : "bg-red-50"
          )}>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {calculationResult.balance >= 0 ? "Estimated refund" : "Amount owed to ATO"}
            </p>
            <p className={cn(
              "font-display text-3xl font-black",
              calculationResult.balance >= 0 ? "text-emerald-600" : "text-red-600"
            )}>
              {calculationResult.balance >= 0 ? "+" : "−"}
              {formatValue(Math.abs(calculationResult.balance))}
            </p>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border text-xs">
            {[
              { label: "Gross employment income", value: calculationResult.grossEmploymentIncome },
              { label: "+ Business income", value: calculationResult.businessIncome },
              { label: "+ Other income", value: calculationResult.otherIncome },
              { label: "− Deductions", value: -calculationResult.totalDeductions },
              { label: "Taxable income", value: calculationResult.taxableIncome, bold: true, highlight: true },
              { label: "Income tax (bracket)", value: -calculationResult.incomeTax, red: true },
              ...(calculationResult.lito > 0 ? [{ label: "Low Income Tax Offset (LITO)", value: calculationResult.lito, green: true }] : []),
              { label: "Medicare Levy", value: -calculationResult.medicareLevy, red: true },
              { label: "Total tax liability", value: -calculationResult.totalTaxLiability, bold: true, highlight: true },
              { label: "+ PAYG tax withheld", value: calculationResult.totalTaxWithheld, green: true },
            ].map((row, i) => (
              <div key={i} className={cn(
                "flex justify-between items-center px-3 py-2",
                row.highlight && "bg-muted/20 font-bold",
                row.green && "text-emerald-700",
                row.red && "text-red-600"
              )}>
                <span className={cn(row.bold ? "text-foreground" : "text-muted-foreground")}>
                  {row.label}
                </span>
                <span className="font-semibold">
                  {row.value >= 0 ? "$" : "−$"}
                  {Math.abs(row.value).toLocaleString("en-AU", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-around rounded-xl border border-border bg-muted/30 px-2 py-3">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-extrabold text-foreground">
                {calculationResult.effectiveRate.toFixed(2)}%
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                Effective rate
              </span>
            </div>
            <div className="w-px bg-border self-stretch" />
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-extrabold text-foreground">
                {formatValue(calculationResult.totalTaxLiability)}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                Total tax
              </span>
            </div>
            <div className="w-px bg-border self-stretch" />
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-extrabold text-foreground">
                {formatValue(calculationResult.net)}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                After-tax income
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_TAX}/book-expert`} prefetch={false} className="flex-1">
              <Button className="w-full gap-2 text-white" style={{ backgroundColor: accent }}>
                Book an expert <ArrowRight className="size-4" />
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setShowResults(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors text-center w-full py-1"
            >
              Recalculate
            </button>
          </div>
        </div>
      )}

      {/* ── Advanced Options Overlay ── */}
      {showAdvanced && (
        <div className="absolute inset-0 z-10 rounded-2xl bg-white/95 backdrop-blur-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Advanced Options
              </p>
              <p className="text-xs text-muted-foreground">Additional income &amp; deductions</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAdvanced(false)}
              className="h-7 w-7 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
            >
              <X className="h-3.5 w-3.5 text-foreground" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="businessIncome"
                render={({ field }) => (
                  <div className="grid gap-1.5">
                    <FormLabel className="text-xs font-semibold text-muted-foreground">
                      Business / sole trader income
                    </FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input type="number" placeholder="10000" className="pl-7 bg-background" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </div>
                )}
              />
              <FormField
                control={form.control}
                name="otherIncome"
                render={({ field }) => (
                  <div className="grid gap-1.5">
                    <FormLabel className="text-xs font-semibold text-muted-foreground">
                      Other income
                    </FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input type="number" placeholder="2000" className="pl-7 bg-background" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </div>
                )}
              />
              <FormField
                control={form.control}
                name="totalDeduction"
                render={({ field }) => (
                  <div className="grid gap-1.5">
                    <FormLabel className="text-xs font-semibold text-muted-foreground">
                      Total deductions
                    </FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input type="number" placeholder="5000" className="pl-7 bg-background" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </div>
                )}
              />
              <FormField
                control={form.control}
                name="otherOffsets"
                render={({ field }) => (
                  <div className="grid gap-1.5">
                    <FormLabel className="text-xs font-semibold text-muted-foreground">
                      LMITO / other offsets
                    </FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-muted-foreground text-sm font-medium">$</span>
                        <Input type="number" placeholder="0" className="pl-7 bg-background" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </div>
                )}
              />
            </div>
          </div>

          <Button
            type="button"
            onClick={() => setShowAdvanced(false)}
            className="mt-3 w-full font-semibold"
          >
            Done
          </Button>
        </div>
      )}
      </Form>
    </div>
  );
}
