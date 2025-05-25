import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { taxReturnFaqs } from "@/constants/tax-return/tax-return-faqs";

export function TaxReturnFaqSection() {
  return (
    <section id="faqs" className="px-6 py-12">
      <RevealWrapper>
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-center">
          Frequently Asked Questions
        </h2>
      </RevealWrapper>

      <div className="mt-6 lg:mt-12">
        <Accordion type="single" collapsible className="border-t">
          {taxReturnFaqs.map((faq) => {
            return (
              <RevealWrapper key={faq.id} className="border-b">
                <AccordionItem value={faq.id}>
                  <AccordionTrigger className="text-lg font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base">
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
