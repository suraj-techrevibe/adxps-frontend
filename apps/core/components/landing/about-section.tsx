import React from "react";
import Image from "next/image";

import { aboutStats } from "@/constants/about-stats";

import { Badge } from "@workspace/ui/components/badge";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function AboutSection() {
  return (
    <section id="about-section" className="px-6 py-12 max-w-[80rem] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <RevealWrapper>
          <Image
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNUTNRmGGuRJ2F1rPgak79hdq8CYnljmcbx3p"
            alt="about-cover"
            width={360}
            height={360}
            className="w-full h-auto max-h-120 object-cover rounded-2xl pointer-events-none"
          />
        </RevealWrapper>

        <div className="space-y-6 self-center">
          <div className="flex flex-col gap-2 items-start text-start">
            <RevealWrapper>
              <Badge variant="outline">Who we are?</Badge>
            </RevealWrapper>

            <RevealWrapper>
              <h3 className="font-display text-3xl font-bold">About us</h3>
            </RevealWrapper>

            <RevealWrapper>
              <p className="text-base text-muted-foreground">
                We are a dynamic and customer-focused agency dedicated to making
                life easier, whether you&apos;re planning a journey, pursuing
                opportunities abroad, or managing essential services. With a
                team of experienced professionals and a strong commitment to
                excellence, we aim to be your trusted partner in every step. At
                our core, we believe in delivering reliable, efficient, and
                personalized services that empower individuals and businesses to
                achieve more—locally and globally.
              </p>
            </RevealWrapper>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {aboutStats.map((item) => {
              return (
                <RevealWrapper key={item.id}>
                  <h3 className="font-display font-bold text-3xl">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    {item.subtitle}
                  </p>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
