import React from "react";
import Image from "next/image";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { taxReturnWhys } from "@/constants/tax-return/tax-return-whys";

export function TaxReturnWhySection() {
  return (
    <section
      id="why-ad-tax"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 items-center"
    >
      <RevealWrapper>
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Why AD Tax?
        </h2>
      </RevealWrapper>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {taxReturnWhys.map((reason) => {
          return (
            <RevealWrapper key={reason.id}>
              <li className="flex flex-col gap-2 items-center text-center">
                <Image
                  src={reason.imageUrl}
                  alt="illustration"
                  width={128}
                  height={128}
                  className="w-32 h-auto dark:invert"
                />
                <h4 className="text-xl font-semibold">{reason.title}</h4>
                <p className="text-base">{reason.description}</p>
              </li>
            </RevealWrapper>
          );
        })}
      </ul>
    </section>
  );
}
