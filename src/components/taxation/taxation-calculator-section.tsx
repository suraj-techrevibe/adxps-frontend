import React from "react";
import Image from "next/image";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { TaxationCalculatorForm } from "@/components/taxation/taxation-calculator-form";

export function TaxationCalculatorSection() {
  return (
    <section
      id="calculator"
      className="px-6 py-12 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12"
    >
      <div>
        <RevealWrapper>
          <Image
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhO73Wip3B2OFvNa4VC7UEWMchizoJmIApluR"
            alt="cover"
            width={640}
            height={640}
            className="w-full h-auto rounded-2xl aspect-square object-cover object-center border border-border"
          />
        </RevealWrapper>
        <RevealWrapper className="hidden md:flex flex-col gap-2 mt-2">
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
        </RevealWrapper>
      </div>

      <RevealWrapper>
        <TaxationCalculatorForm />
      </RevealWrapper>
    </section>
  );
}
