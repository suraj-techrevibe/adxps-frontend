import React from "react";
import Image from "next/image";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { faqs } from "@/constants/faqs";

async function getFaqs() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DOMAIN_API}/faqs/public/EVENT`,
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return faqs;
    const result = await response.json();
    return Array.isArray(result) && result.length ? result : faqs;
  } catch {
    return faqs;
  }
}

export async function FaqSection() {
  const visibleFaqs = await getFaqs();
  return (
    <section
      id="faqs"
      className="relative isolate overflow-hidden bg-[#fff8ed] px-6 py-14 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-[#ffe5bd]/70" />
      <div className="pointer-events-none absolute -right-28 -top-20 size-72 rounded-full bg-[#ffe5bd]/70" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 size-80 rounded-full bg-[#ffe5bd]/60" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10">
        <div className="w-full max-w-2xl space-y-2 text-center">
          <RevealWrapper>
            <div className="mb-2 flex items-center justify-center gap-3 text-[#f5a623]">
              <span className="h-px w-16 bg-[#f5a623]/60" />
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#f5a623] text-lg font-bold leading-none">
                ?
              </span>
              <span className="h-px w-16 bg-[#f5a623]/60" />
            </div>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-[#17216c] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-sm leading-relaxed text-[#303a85] sm:text-base">
              Have questions? Find quick answers to the most common inquiries
              about our features, services, and how everything works.
            </p>
          </RevealWrapper>
        </div>

        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(260px,0.85fr)_minmax(0,1.35fr)] lg:gap-12">
          <RevealWrapper className="flex items-center justify-center">
            <Image
              src="/images/faq-illustration.png"
              alt="Illustration of questions, chat bubbles, and a calendar"
              width={768}
              height={512}
              className="h-auto w-full max-w-md object-contain"
            />
          </RevealWrapper>

          <div className="w-full">
            <Accordion type="single" collapsible className="space-y-3">
              {visibleFaqs.map((faq) => {
                return (
                  <RevealWrapper key={faq.id}>
                    <AccordionItem
                      value={faq.id}
                      className="rounded-2xl border-0 bg-white px-5 shadow-[0_8px_24px_rgba(48,42,90,0.08)]"
                    >
                      <AccordionTrigger className="py-4 text-left text-sm font-semibold text-[#17216c] hover:no-underline sm:text-base">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </RevealWrapper>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
