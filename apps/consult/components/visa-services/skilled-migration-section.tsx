import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function SkilledMigrationSection() {
  return (
    <section className="relative w-full bg-[#fff7e9] px-6 pb-[10px] pt-[18px] md:px-10 md:pb-[12px] md:pt-[22px] xl:px-14">
      <div className="mx-auto w-full max-w-[1060px]">
        {/* MOST POPULAR */}
        <RevealWrapper>
          <div className="mb-[18px] flex items-center justify-center gap-[9px]">
            <Image
              src="/images/most-popular-icon.png"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] object-contain"
            />

            <p className="text-[14px] font-medium uppercase tracking-[0.18em] text-[#ff9418] sm:text-[15px]">
              Most Popular
            </p>
          </div>
        </RevealWrapper>

        {/* SKILLED MIGRATION CARD */}
        <RevealWrapper delay={0.15}>
          <article className="relative grid min-h-[350px] overflow-hidden rounded-[15px] border border-white/90 bg-[#fffaf3] shadow-[0_7px_24px_rgba(60,45,20,0.025)] md:grid-cols-2">
            {/* LEFT PANEL */}
            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff0d8]/65 via-[#fff7e9]/75 to-[#fffaf3] md:min-h-[350px]">
              {/* subtle warm glow */}
              <div className="pointer-events-none absolute left-[14%] top-[14%] h-[180px] w-[180px] rounded-full bg-[#ffd99b]/10 blur-[60px]" />

              <div className="pointer-events-none absolute bottom-[6%] right-[8%] h-[160px] w-[160px] rounded-full bg-white/35 blur-[55px]" />

              {/* FIGMA TARGET IMAGE */}
              <Image
                src="/images/skilled-migration-target.png"
                alt="Skilled migration target"
                width={155}
                height={155}
                className="relative z-10 h-[150px] w-auto object-contain"
                priority
              />
            </div>

            {/* CENTRE DIVIDER */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px bg-white/95 md:block" />

            {/* RIGHT PANEL */}
            <div className="relative flex min-h-[300px] flex-col justify-center bg-[#fffdfa]/65 px-8 py-8 md:min-h-[350px] md:px-[52px] md:py-[30px]">
              {/* WORK & SKILLS */}
              <span className="inline-flex w-fit items-center rounded-full bg-[#ff9418] px-[13px] py-[5px] text-[13px] font-medium uppercase tracking-[0.13em] text-[#29256d]">
                Work &amp; Skills
              </span>

              {/* TITLE */}
              <h2 className="mt-[13px] text-[32px] font-bold leading-[1.05] tracking-tight text-[#29256d] sm:text-[35px]">
                Skilled Migration
              </h2>

              {/* SUBCLASS */}
              <span className="mt-[13px] inline-flex w-fit items-center rounded-full bg-[#d5d1c8] px-[13px] py-[7px] text-[13px] font-semibold uppercase text-[#ff9418] sm:text-[14px]">
                Subclass 189/190/141
              </span>

              {/* DESCRIPTION */}
              <p className="mt-[12px] max-w-[420px] text-[18px] leading-[1.45] text-[#77736f] sm:text-[19px]">
                From skilled work visas to student pathways — we cover every
                route to Australia.
              </p>

              {/* ENQUIRY */}
              <Link
                prefetch={false}
                href="/contact"
                className="group mt-[27px] inline-flex w-fit items-center gap-[18px] text-[16px] font-semibold text-[#ff9418] sm:text-[17px]"
              >
                Enquiry this pathway

                <ArrowRightIcon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </RevealWrapper>
      </div>
    </section>
  );
}