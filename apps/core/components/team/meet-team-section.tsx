import React from "react";
import Image from "next/image";

import { cn } from "@workspace/ui/lib/utils";
import { teamShowcase } from "@/constants/team-showcase";

import { Badge } from "@workspace/ui/components/badge";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function MeetTeamSection() {
  return (
    <section
      id="meet-team-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">Who sets the standard?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">Meet our Team</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            A quick look at the people who lead, support, and shape the work of
            AD Express Services across all departments.
          </p>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 grid-rows-4 sm:grid-rows-3 gap-2 sm:gap-4 h-80 sm:h-[540px] max-w-5xl mx-auto">
        {teamShowcase.map((item, index) => {
          return (
            <RevealWrapper
              key={item.id}
              className={cn(
                "w-full h-full",
                [1, 3, 5, 6].includes(index + 1)
                  ? "sm:row-span-2"
                  : "sm:row-span-1",
                [1, 3, 4, 5].includes(index + 1) ? "row-span-2" : "row-span-1"
              )}
            >
              <Image
                src={item.url}
                alt={`team-showcase-${item.id}`}
                width={240}
                height={240}
                className="w-full h-full object-cover object-center rounded-full pointer-events-none"
              />
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
