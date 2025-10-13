"use client";

import React from "react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { OrganizationChart } from "@/components/behind-the-scene/organization-chart";

export function MeetTeamSection() {
  return (
    <section
      id="meet-team"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Meet the Team
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            The amazing people who bring their best every day, turning ADXPS
            into the success story it is today.
          </p>
        </RevealWrapper>
      </div>

      <RevealWrapper>
        <OrganizationChart />
      </RevealWrapper>
    </section>
  );
}
