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
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates
            qui odit corporis, possimus voluptatum non? Ipsum obcaecati at
            eligendi amet doloremque eaque, ipsa vel inventore atque,
            necessitatibus ab aut debitis architecto, illum quis! Modi adipisci,
            ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere
            amet ullam sed illum placeat eligendi.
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
