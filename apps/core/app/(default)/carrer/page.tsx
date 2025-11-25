import React from "react";
import { BriefcaseBusinessIcon } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import { Badge } from "@workspace/ui/components/badge";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { CarrerCategoryMenu } from "@/components/carrer/carrer-category-menu";

export default function CarrerPage() {
  return (
    <main>
      <section
        id="faq-section"
        className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
      >
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex flex-col gap-2 items-center text-center">
            <RevealWrapper>
              <Badge variant="outline">We&apos;re hiring!</Badge>
            </RevealWrapper>

            <RevealWrapper>
              <h3 className="font-display text-3xl font-bold">
                Join us in shaping the future
              </h3>
            </RevealWrapper>

            <RevealWrapper>
              <p className="text-base text-muted-foreground">
                We welcome people with a relentless passion, an agile mindset,
                and a fast-learning culture. Be part of a passionate team where
                ideas grow, innovation thrives, and your work creates real
                impact
              </p>
            </RevealWrapper>
          </div>

          <RevealWrapper>
            <CarrerCategoryMenu />
          </RevealWrapper>
        </div>

        <RevealWrapper>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <BriefcaseBusinessIcon />
              </EmptyMedia>
              <EmptyTitle>No Jobs Available</EmptyTitle>
              <EmptyDescription>
                There are no openings available right now. Please check back
                later.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </RevealWrapper>
      </section>
    </main>
  );
}
