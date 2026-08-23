import React from "react";
import Link from "next/link";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { faqs } from "@/constants/faqs";

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      <div className="mx-auto w-full max-w-[96rem] px-6 pb-20 pt-8 md:px-10 md:pb-24 md:pt-10 xl:px-14">
        {/* Section Heading */}
        <div className="mx-auto max-w-[820px] text-center">
          <RevealWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#2b2768] md:text-base">
              FAQ
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.15}>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#2b2768] sm:text-4xl md:text-5xl">
              Frequently Asked Questions
            </h2>
          </RevealWrapper>

          <RevealWrapper delay={0.25}>
            <p className="mx-auto mt-5 max-w-[700px] text-base leading-7 text-[#77736e] sm:text-lg">
              Find answers to common questions about our education, visa,
              migration and consultation services.
            </p>
          </RevealWrapper>
        </div>

        {/* FAQ Content */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_0.75fr] lg:items-start lg:gap-14">
          {/* Accordion */}
          <RevealWrapper>
            <div className="overflow-hidden rounded-[28px] border border-[#ded7ca] bg-white">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className={`border-[#e6dfd4] px-6 md:px-8 ${
                      index === faqs.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <AccordionTrigger className="py-6 text-left text-base font-semibold leading-6 text-[#2b2768] hover:no-underline sm:text-lg md:py-7">
                      {faq.question}
                    </AccordionTrigger>

                    <AccordionContent className="pb-6 pr-8 text-base leading-7 text-[#77736e]">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </RevealWrapper>

          {/* More Questions Card */}
          <RevealWrapper delay={0.2}>
            <aside className="relative overflow-hidden rounded-[32px] bg-[#ff9418] px-7 py-10 text-white md:px-9 md:py-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border-[30px] border-white/10" />

              <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full border-[34px] border-white/10" />

              <div className="pointer-events-none absolute bottom-14 right-8 h-6 w-6 rounded-full bg-white/20" />

              <div className="relative z-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#ff9418] shadow-sm">
                  <MailIcon className="h-7 w-7" />
                </div>

                <p className="mt-8 text-sm font-medium uppercase tracking-[0.17em] text-white/80">
                  Need More Help?
                </p>

                <h3 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  Do you have more questions?
                </h3>

                <p className="mt-5 text-base leading-7 text-white/90">
                  If you cannot find the answer you are looking for, contact our
                  team and we&apos;ll help you with your enquiry.
                </p>

                <Link
                  prefetch={false}
                  href="/contact"
                  className="group mt-8 inline-flex min-h-[58px] w-full items-center justify-between rounded-xl bg-[#2b2768] px-6 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#211b63] hover:shadow-lg sm:w-auto sm:min-w-[240px]"
                >
                  <span>Send Direct Mail</span>

                  <span className="ml-6 flex h-8 w-8 items-center justify-center rounded-full border border-white/40">
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </div>
            </aside>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}