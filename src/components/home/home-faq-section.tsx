import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { homeFaqs } from "@/constants/home-faqs";

export function HomeFaqSection() {
  return (
    <section id="faqs" className="px-6 py-12">
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">FAQs</h3>

        <div className="md:col-span-2 flex flex-col gap-4 items-start">
          <p className="scroll-m-20 text-xl font-semibold tracking-tight">
            Have questions? We’ve got answers. Browse through the most commonly
            asked questions to find quick solutions and helpful information
            about our products, services, and policies. Whether you're just
            getting started or need specific details, this section is here to
            help you.
          </p>
        </div>
      </div>

      <div className="mt-6 lg:mt-12">
        <Accordion type="single" collapsible className="border-t border-b">
          {homeFaqs.map((faq) => {
            return (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-lg font-semibold">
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
