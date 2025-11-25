import React from "react";
import { Metadata } from "next";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Badge } from "@workspace/ui/components/badge";

import { faqs } from "@/constants/faqs";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export const metadata: Metadata = {
  title: "FAQs - AD Express Services",
  description:
    "Get clear answers to common questions about AD Express Services, including travel assistance, taxation support, remittance services, consultancy, and more. This page helps you quickly understand our processes, offerings, and customer support options.",
};

export default function FaqsPage() {
  return (
    <main>
      <section
        id="faq-section"
        className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
      >
        <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
          <RevealWrapper>
            <Badge variant="outline">Got any questions?</Badge>
          </RevealWrapper>

          <RevealWrapper>
            <h3 className="font-display text-3xl font-bold">Our FAQs</h3>
          </RevealWrapper>

          <RevealWrapper>
            <p className="text-base text-muted-foreground">
              Browse through the most commonly asked questions to find quick
              solutions and helpful information about our products, services,
              and policies.
            </p>
          </RevealWrapper>
        </div>

        <Accordion type="single" collapsible className="max-w-2xl mx-auto">
          {faqs.map((faq) => {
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
      </section>
    </main>
  );
}
