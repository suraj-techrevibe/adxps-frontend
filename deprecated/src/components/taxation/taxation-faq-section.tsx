import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { taxationFaqs } from "@/constants/taxation/taxation-faqs";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";

export function TaxationFaqSection() {
  return (
    <section
      id="faqs"
      className="px-6 py-12 flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-center">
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

      <div className="w-full max-w-2xl">
        <Accordion type="single" collapsible>
          {taxationFaqs.map((faq) => {
            return (
              <RevealWrapper key={faq.id} className="border-b last:border-b-0">
                <AccordionItem value={faq.id}>
                  <AccordionTrigger className="text-base font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </RevealWrapper>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
