import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { agencyShowcaseOne, agencyShowcaseTwo } from "@/constants/agency-showcase";
import { aboutStats } from "@/constants/about-stats";

export function AboutSection() {
  const photos = [
    ...agencyShowcaseOne.slice(0, 2),
    ...agencyShowcaseTwo.slice(0, 1),
  ];

  return (
    <section id="about-section" className="relative overflow-hidden bg-[#fff8ef] px-6 py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-[#ffdfb8]/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <RevealWrapper className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f5c18e] bg-white/80 px-4 py-2 text-sm font-bold text-[#d65f1a]">
            About Us
          </span>
          <h2 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-[#30231c] sm:text-5xl lg:text-[3.4rem]">
            More than a service —
            <span className="block text-[#ed681d]">a community partner.</span>
          </h2>
          <p className="text-base font-medium leading-7 text-[#5f4b3d] sm:text-lg">
            We are a multi-service solutions provider dedicated to supporting your travel, career, financial, and digital needs.
          </p>
          <p className="leading-7 text-[#735c4b]">
            From arriving as an overseas student to building a career, securing residency, managing finances, growing a business, and embracing digital solutions — we provide practical, reliable support at every stage of life.
          </p>
          <p className="leading-7 text-[#735c4b]">
            Rooted in the Nepalese community and expanding to serve all Asian migrants, we combine professional expertise with genuine care. Beyond services, we invest in people through volunteering, guidance, and community programs that create real impact — locally and globally.
          </p>
          <p className="border-l-4 border-[#ed681d] pl-4 font-bold leading-6 text-[#493326]">
            One community. Many solutions. Life&apos;s journey, made easier — together.
          </p>
          <Link href="/team" className="inline-flex items-center gap-2 rounded-full bg-[#ed681d] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(237,104,29,0.2)] transition hover:-translate-y-0.5 hover:bg-[#d95712]">
            Meet our team <ArrowRightIcon className="size-4" />
          </Link>
        </RevealWrapper>

        <div className="space-y-4">
          <RevealWrapper className="grid grid-cols-12 gap-3">
            <div className="relative col-span-8 h-56 overflow-hidden rounded-[1.8rem] border-4 border-white bg-[#f7dfc6] shadow-[0_18px_45px_rgba(116,67,33,0.12)] sm:h-72">
              <Image unoptimized src={photos[0]!.url} alt={photos[0]!.title} width={900} height={650} className="h-full w-full object-cover" />
            </div>
            <div className="relative col-span-4 mt-8 h-48 overflow-hidden rounded-[1.6rem] border-4 border-white bg-[#f7dfc6] shadow-[0_18px_45px_rgba(116,67,33,0.12)] sm:h-56">
              <Image unoptimized src={photos[1]!.url} alt={photos[1]!.title} width={500} height={650} className="h-full w-full object-cover" />
            </div>
            <div className="relative col-span-5 -mt-8 h-36 overflow-hidden rounded-[1.6rem] border-4 border-white bg-[#f7dfc6] shadow-[0_18px_45px_rgba(116,67,33,0.12)] sm:h-44">
              <Image unoptimized src={photos[2]!.url} alt={photos[2]!.title} width={650} height={450} className="h-full w-full object-cover" />
            </div>
            <div className="col-span-7 -mt-2 grid grid-cols-2 gap-2 sm:gap-3">
              {aboutStats.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#f4c99f] bg-white/90 p-3 shadow-[0_10px_24px_rgba(116,67,33,0.06)] sm:p-4">
                  <div className="mb-2 grid size-8 place-items-center rounded-lg bg-[#fff0df] text-[#ed681d]">
                    <item.icon className="size-4" />
                  </div>
                  <p className="font-display text-2xl font-extrabold text-[#30231c] sm:text-3xl">{item.title}</p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase leading-4 tracking-wide text-[#8a6b55] sm:text-xs">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
