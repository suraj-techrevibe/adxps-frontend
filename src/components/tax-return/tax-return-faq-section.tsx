import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { taxReturnFaqs } from "@/constants/tax-return/tax-return-faqs";

export function TaxReturnFaqSection() {
  return (
    <section id="faqs" className="px-6 py-12">
      <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-center">
        Frequently Asked Questions
      </h2>

      <div className="mt-6 lg:mt-12">
        <Accordion type="single" collapsible className="border-t border-b">
          {taxReturnFaqs.map((faq) => {
            return (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
