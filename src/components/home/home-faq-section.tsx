import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { homeFaqs } from "@/constants/home/home-faqs";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";

export function HomeFaqSection() {
  return (
    <section id="faqs" className="px-6 py-12">
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <RevealWrapper>
          <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
            FAQs
          </h3>
        </RevealWrapper>

        <div className="md:col-span-2 flex flex-col gap-4 items-start">
          <RevealWrapper>
            <p className="scroll-m-20 text-lg font-medium tracking-tight">
              Have questions? We&apos;ve got answers. Browse through the most
              commonly asked questions to find quick solutions and helpful
              information about our products, services, and policies. Whether
              you&apos;re just getting started or need specific details, this
              section is here to help you.
            </p>
          </RevealWrapper>
        </div>
      </div>

      <div className="mt-6 lg:mt-12">
        <Accordion type="single" collapsible className="border-t">
          {homeFaqs.map((faq) => {
            return (
              <RevealWrapper key={faq.id} className="border-b">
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
