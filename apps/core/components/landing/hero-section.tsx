"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRightIcon, GiftIcon, PlaneIcon, SparklesIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { useAppSelector } from "@/hooks/use-app-selector";
import { agencyShowcaseOne, agencyShowcaseTwo } from "@/constants/agency-showcase";

const heroPhotos = [
  ...agencyShowcaseOne.slice(0, 2),
  ...agencyShowcaseTwo.slice(0, 1),
];

export function HeroSection() {
  const profile = useAppSelector((state) => state.profile.info);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  function handleReferClick() {
    if (profile) {
      window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/refer-friends`;
      return;
    }

    setShowLoginPrompt(true);
    window.setTimeout(() => setShowLoginPrompt(false), 3000);
  }

  return (
    <section id="hero-section" className="relative isolate overflow-hidden bg-[#fff5e9]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 -top-40 size-[28rem] rounded-full bg-[#ffdfb8]/70 blur-3xl" />
        <div className="absolute -right-36 top-10 size-[32rem] rounded-full bg-[#ffd4a1]/60 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-48 w-2/3 rounded-full bg-white/70 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-[80rem] items-center gap-10 px-6 pb-16 pt-10 sm:px-8 sm:pb-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-10 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-start"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f5b16d]/60 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#bd5517] shadow-sm">
            <SparklesIcon className="size-4" />
            One community. Many solutions.
          </span>

          <h1 className="max-w-2xl font-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight text-[#30231c] sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem]">
            Everything you need.
            <span className="mt-1 block text-[#ed681d]">All in one place.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#665044] sm:text-lg sm:leading-8">
            Connecting communities. Empowering dreams. Delivering solutions.
            Trusted support for travel, education, finance, events and technology.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              className="h-12 rounded-full bg-[#ed681d] px-6 text-sm font-bold text-white shadow-[0_12px_26px_rgba(237,104,29,0.24)] hover:bg-[#d95712]"
              asChild
            >
              <Link href="/#service-section">
                Explore Our Services
                <ArrowRightIcon className="ml-2 size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-full border-[#e9a66b] bg-white/80 px-6 text-sm font-bold text-[#713819] hover:bg-white"
              asChild
            >
              <Link href="/contact">Talk to our team</Link>
            </Button>
          </div>

          <div className="mt-7 w-full max-w-md">
            {showLoginPrompt && (
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-red-600">
                <span>Please log in first to refer a friend.</span>
                <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`} className="underline">
                  Login
                </Link>
              </div>
            )}
            <button
              type="button"
              onClick={handleReferClick}
              className="group flex w-full items-center gap-3 rounded-2xl border border-[#f2c18f] bg-white/80 p-3.5 text-left shadow-[0_12px_30px_rgba(115,61,24,0.07)] backdrop-blur transition hover:-translate-y-0.5 hover:border-[#ed681d]/50 hover:bg-white"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0dd] text-[#ed681d]">
                <GiftIcon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-[#30231c]">Refer a Friend</span>
                  <span className="rounded-full bg-[#ed681d] px-2.5 py-1 text-[10px] font-extrabold text-white">
                    +25 Coins
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#795c49]">
                  Invite friends to AD Express Services and both of you receive rewards.
                </span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-[#ed681d] transition group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
          className="relative mx-auto w-full max-w-[44rem]"
        >
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-[#ffd39d] via-[#fff7e9] to-[#f7b777] opacity-80 blur-2xl" />
          <div className="relative grid grid-cols-12 grid-rows-[13rem_10rem] gap-3 sm:grid-rows-[17rem_13rem]">
            <div className="relative col-span-8 row-span-2 overflow-hidden rounded-[2rem] border-4 border-white/80 bg-[#f5d5b4] shadow-[0_24px_60px_rgba(121,67,29,0.16)]">
              <Image
                unoptimized
                src={heroPhotos[0]!.url}
                alt={heroPhotos[0]!.title}
                width={900}
                height={1200}
                priority
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#492a19]/45 to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full border border-white/45 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8d461d] shadow-sm sm:text-xs">
                Support at every step
              </span>
            </div>

            <div className="relative col-span-4 overflow-hidden rounded-[1.6rem] border-4 border-white/80 bg-[#f9dfc2] shadow-[0_18px_40px_rgba(121,67,29,0.12)]">
              <Image
                unoptimized
                src={heroPhotos[1]!.url}
                alt={heroPhotos[1]!.title}
                width={600}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative col-span-4 overflow-hidden rounded-[1.6rem] border-4 border-white/80 bg-[#f9dfc2] shadow-[0_18px_40px_rgba(121,67,29,0.12)]">
              <Image
                unoptimized
                src={heroPhotos[2]!.url}
                alt={heroPhotos[2]!.title}
                width={600}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute -bottom-5 right-2 flex items-center gap-2 rounded-2xl border border-[#f3c18e] bg-white/95 px-4 py-3 shadow-[0_14px_32px_rgba(121,67,29,0.12)] sm:-right-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#fff0dd] text-[#ed681d]">
              <PlaneIcon className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-extrabold text-[#30231c]">Here for your journey</span>
              <span className="block text-[10px] text-[#795c49]">Travel · Study · Business · Technology</span>
            </span>
          </div>
        </motion.div>
      </div>

      <div className="h-2 w-full bg-gradient-to-r from-[#f6a33b] via-[#ed681d] to-[#f8c16f]" />
    </section>
  );
}
