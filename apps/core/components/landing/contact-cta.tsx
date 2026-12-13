import React from "react";
import Link from "next/link";
import { ArrowRightIcon, HeadsetIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function ContactCta() {
  return (
    <section id="contact-cta" className="relative overflow-hidden bg-[#fff8ef] px-6 py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-[80rem]">
        <RevealWrapper className="relative flex flex-col items-center justify-between gap-7 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#ed681d] via-[#f47a25] to-[#f5a13b] px-7 py-9 text-white shadow-[0_22px_55px_rgba(193,87,24,0.2)] sm:px-10 lg:flex-row lg:px-14 lg:py-11">
          <div className="pointer-events-none absolute -right-10 -top-24 size-72 rounded-full border-[36px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-2/3 rounded-full bg-[#ffcf84]/30 blur-2xl" />
          <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white/30 bg-white/15">
              <HeadsetIcon className="size-9" />
            </span>
            <span>
              <span className="block font-display text-2xl font-extrabold sm:text-3xl">Let&apos;s achieve more together.</span>
              <span className="mt-1 block max-w-xl text-sm leading-6 text-white/90">
                Get in touch with our team today for personalised support.
              </span>
            </span>
          </div>
          <Link href="/contact" prefetch={false} className="relative shrink-0">
            <Button className="h-12 rounded-full bg-white px-7 text-sm font-bold text-[#c65316] shadow-sm hover:bg-[#fff5e9]">
              Contact Us <ArrowRightIcon className="ml-2 size-4" />
            </Button>
          </Link>
        </RevealWrapper>
      </div>
    </section>
  );
}
