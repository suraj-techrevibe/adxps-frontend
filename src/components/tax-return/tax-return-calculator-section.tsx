import React from "react";
import Image from "next/image";

import { TaxReturnCalculatorForm } from "@/components/tax-return/tax-return-calculator-form";

export function TaxReturnCalculatorSection() {
  return (
    <section
      id="calculator"
      className="px-6 py-12 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12"
    >
      <div>
        <Image
          src="/images/tax-return/calculator/calculator.jpg"
          alt="cover"
          width={640}
          height={640}
          className="w-full h-auto rounded-2xl aspect-square object-cover object-center border border-border"
        />
        <div className="hidden sm:flex flex-col gap-2 mt-2">
          <p className="font-semibold text-xs">Important Information</p>
          <p className="text-xs text-muted-foreground">
            This calculator estimates your FY2023-2024 tax return. This means it
            is for your income between 01 July 2023 – 30 June 2024. Our simple
            tax calculator is updated every year in conjunction with the
            Australian Taxation Office's Pay As You Go (PAYG) schedules. Find
            out more about the ATO's rates.
          </p>
          <p className="text-xs text-muted-foreground">
            Please be mindful that our tax calculations are only estimates. To
            find out what your final tax return summary will look like, call us
            and let our tax accountants walk you through the tax refund process
            with ease.
          </p>
        </div>
      </div>

      <TaxReturnCalculatorForm />
    </section>
  );
}
