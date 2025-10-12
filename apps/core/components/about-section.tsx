import React from "react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function AboutSection() {
  return (
    <section
      id="about"
      className="px-6 py-12 grid md:grid-cols-3 gap-1 md:gap-6 border-b border-border"
    >
      <RevealWrapper>
        <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Who We Are?
        </h3>
      </RevealWrapper>

      <div className="col-span-1 md:col-span-2 flex flex-col gap-4 items-start">
        <RevealWrapper>
          <p className="scroll-m-20 text-lg font-medium tracking-tight">
            We are a dynamic and customer-focused agency dedicated to making
            life easier, whether you&apos;re planning a journey, pursuing
            opportunities abroad, or managing essential services. With a team of
            experienced professionals and a strong commitment to excellence, we
            aim to be your trusted partner in every step. At our core, we
            believe in delivering reliable, efficient, and personalized services
            that empower individuals and businesses to achieve more—locally and
            globally.
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}
