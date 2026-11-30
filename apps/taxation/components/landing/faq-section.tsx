"use client";
import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@workspace/ui/components/accordion";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { faqs } from "@/constants/faqs";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | undefined>(undefined);
  const [visibleFaqs, setVisibleFaqs] = useState(faqs);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_DOMAIN_API}/faqs/public/TAXATION`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : []))
      .then((items) => {
        if (Array.isArray(items) && items.length) setVisibleFaqs(items);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  return (
    <section id="faqs" className="px-6 py-12 flex flex-col items-start">
      <div className="text-left w-full max-w-2xl space-y-2">
        <p className="text-[11px] font-semibold text-amber-500 uppercase">
          FREQUENTLY ASKED QUESTIONS
        </p>
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-left">
            Frequently Asked Questions
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Have questions? Find quick answers to the most common inquiries
            about our features, services, and how everything works.
          </p>
        </RevealWrapper>
      </div>

      <div className="w-full mx-auto max-w-[1287.18994140625px] mt-6 flex flex-col gap-[44px]">
        <Accordion
          className="flex flex-col gap-2"
          type="single"
          collapsible
          value={openId}
          onValueChange={(v) => setOpenId(v as string | undefined)}
        >
          {visibleFaqs.map((faq) => {
            return (
              <AccordionItem key={faq.id} value={faq.id} className="border-0">
                <div className="bg-white border-[0.4px] border-gray-200 rounded-[8px] px-[30px] overflow-hidden shadow-sm">
                  <AccordionTrigger className="flex items-center justify-between w-full h-[60px] text-base font-semibold">
                    <span className="text-base font-semibold">
                      {faq.question}
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="text-base text-muted-foreground">
                    <div className="pt-2 pb-4">
                      <p className="text-sm">{faq.answer}</p>
                    </div>
                  </AccordionContent>
                </div>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
