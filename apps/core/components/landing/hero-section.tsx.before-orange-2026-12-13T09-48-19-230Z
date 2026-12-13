"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRightIcon,
  GiftIcon,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { useAppSelector } from "@/hooks/use-app-selector";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { services } from "@/constants/services";

const servicePositions = [
  "left-[50%] top-[10%] -translate-x-1/2 sm:left-[48%] sm:top-[17%]",
  "left-[5%] top-[27%] sm:left-[4%] sm:top-[31%]",
  "right-[4%] top-[24%] sm:right-[6%] sm:top-[30%]",
  "left-[50%] bottom-[7%] -translate-x-1/2 sm:bottom-[14%]",
  "left-[5%] bottom-[23%] sm:left-[4%] sm:bottom-[29%]",
  "right-[4%] bottom-[23%] sm:right-[6%] sm:bottom-[28%]",
];

const logoUrl =
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export function HeroSection() {
  const profile = useAppSelector((state) => state.profile.info);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  function handleReferClick() {
    if (profile) {
      window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT}/refer-friends`;
    } else {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000);
    }
  }

  return (
    <section
      id="hero-section"
      className="relative isolate grid overflow-hidden bg-[#faf8ef] lg:min-h-[calc(100vh-6rem)] lg:grid-cols-2"
    >
      <div className="relative flex min-h-[30rem] items-center overflow-hidden px-5 py-10 sm:px-10 lg:min-h-[calc(100vh-6rem)] lg:px-16 xl:px-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[#faf8ef]" />
          <div className="absolute left-0 top-0 h-[28%] w-[28%] bg-[#19145d]/10 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          <div className="absolute left-[12%] top-0 h-[26%] w-[26%] bg-[#fb9700]/10 [clip-path:polygon(0_0,100%_0,55%_100%)]" />
          <div className="absolute left-0 top-[28%] h-[34%] w-[38%] bg-[#19145d]/8" />
          <div className="absolute bottom-0 right-0 h-[58%] w-[58%] bg-[#fb9700]/10 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          <div className="absolute bottom-[18%] left-[28%] h-[46%] w-[50%] bg-white/60 [clip-path:polygon(0_0,100%_22%,82%_100%,18%_82%)]" />
          <div className="absolute inset-y-0 left-[28%] w-8 bg-[#19145d]/8" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative mx-auto flex w-full max-w-4xl flex-col items-start gap-4 text-left"
        >
          {/* <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-[#fb9700]/25 bg-[#fff7e6]/90 px-3 py-1.5 shadow-sm"
          >
            <SparklesIcon className="size-3.5 text-[#fb9700]" />
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[#c87800]">
              One Community. Many Solutions.
            </span>
          </motion.div> */}

          <motion.div variants={itemVariants} className="space-y-5">
            <h1 className="font-display text-[1.25rem] font-extrabold leading-[1.1] text-[#19145d] min-[390px]:text-[1.45rem] sm:text-[1.9rem] lg:text-[2.1rem] xl:text-[2.5rem] 2xl:text-[3rem]">
              <span className="block whitespace-nowrap">
                Where Your Journey
              </span>
              <span className="block whitespace-nowrap">
                Meets The{" "}
                <span className="text-[#fb9700]">Right Support</span>
              </span>
            </h1>

            <p className="max-w-lg text-[11px] leading-5 text-[#19145d]/82 sm:text-sm sm:leading-6">
              Enjoy a fast and reliable service experience from the moment you
              start. Our focus is on simplifying your process with thoughtful
              support.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <Button
              className="h-9 rounded-lg bg-[#19145d] px-4 text-sm text-white shadow-[0_10px_22px_rgba(25,20,93,0.18)] hover:bg-[#241d7a]"
              asChild
            >
              <Link href="/#service-section">
                Explore Now
                <ArrowRightIcon className="ml-1 size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-9 rounded-lg border-[#fb9700]/70 bg-white/75 px-4 text-sm text-[#19145d] hover:bg-white"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="w-full max-w-sm pt-1">
            {showLoginPrompt && (
              <div className="mb-2 flex items-center gap-2">
                <p className="text-xs font-semibold text-red-500">Please login first to refer a friend.</p>
                <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`} className="text-xs font-semibold text-[#fb9700] underline hover:no-underline">Login</Link>
              </div>
            )}
            <button
              type="button"
              onClick={handleReferClick}
              className="group flex items-center gap-3 rounded-xl border border-[#19145d]/15 bg-white/72 p-3 shadow-[0_18px_35px_rgba(25,20,93,0.08)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#fb9700]/55 hover:bg-white w-full text-left cursor-pointer"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#fb9700]/20 bg-[#fff1d6] text-[#fb9700] transition group-hover:scale-105">
                <GiftIcon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-[#19145d]">
                    Refer a Friend
                  </span>
                  <span className="rounded-full bg-[#fb9700] px-2 py-0.5 text-[10px] font-black text-white">
                    +25 Coins
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#19145d]/70">
                  Invite friends to AD Express Services and both of you receive rewards.
                </span>
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative min-h-[30rem] overflow-hidden bg-[#fff2d7] px-5 py-8 sm:min-h-[42rem] sm:px-8 lg:min-h-[calc(100vh-6rem)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(251,151,0,0.34),rgba(255,246,229,0.55)_34%,rgba(25,20,93,0.18)),linear-gradient(180deg,rgba(255,255,255,0.72),rgba(251,151,0,0.12)_54%)]" />
          <div className="absolute -right-20 top-0 h-[55%] w-[48%] bg-[#19145d]/10 [clip-path:polygon(55%_0,100%_0,100%_100%,0_16%)]" />
          <div className="absolute left-0 top-0 h-[45%] w-[54%] bg-white/45 [clip-path:polygon(0_0,100%_0,55%_100%,0_48%)]" />
          <div className="absolute bottom-0 right-0 h-[48%] w-[58%] bg-[#19145d]/8 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,151,0,0.36),transparent_34%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto flex h-full min-h-[30rem] max-w-[42rem] items-center justify-center sm:min-h-[38rem] lg:min-h-[calc(100vh-8rem)]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 34, ease: "linear", repeat: Infinity }}
            className="absolute left-1/2 top-1/2 size-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#19145d]/30 sm:size-[27rem]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 24, ease: "linear", repeat: Infinity }}
            className="absolute left-1/2 top-1/2 size-[14rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fb9700]/65 sm:size-[20rem]"
          />
          <motion.div
            animate={{ rotate: 338 }}
            initial={{ rotate: -22 }}
            transition={{ duration: 18, ease: "linear", repeat: Infinity }}
            className="absolute left-1/2 top-1/2 h-[12rem] w-[23rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-white/80 shadow-[0_0_45px_rgba(251,151,0,0.42)] sm:h-[16rem] sm:w-[33rem]"
          />
          <motion.div
            animate={{ rotate: -342 }}
            initial={{ rotate: 18 }}
            transition={{ duration: 22, ease: "linear", repeat: Infinity }}
            className="absolute left-1/2 top-1/2 h-[10rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#fb9700]/80 sm:h-[15rem] sm:w-[36rem]"
          />

          {/* <div className="absolute left-1/2 top-[18%] hidden -translate-x-1/2 rotate-[12deg] text-sm font-semibold text-[#19145d]/75 sm:block">
            Simplify Your Process
          </div> */}
          {/* <div className="absolute left-[22%] top-1/2 hidden -translate-y-1/2 rotate-[-58deg] text-sm font-semibold text-[#19145d]/75 sm:block">
            Simplify Your Process
          </div> */}
          {/* <div className="absolute left-1/2 top-[62%] hidden -translate-x-1/2 rotate-[-18deg] text-sm font-semibold text-[#19145d]/75 sm:block sm:text-base">
            Thoughtful Support
          </div> */}

          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.04, 1] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            className="relative z-10"
          >
            <Image
              unoptimized
              src={logoUrl}
              alt="AD Express Services logo"
              width={96}
              height={96}
              priority
              className="size-20 object-contain drop-shadow-[0_18px_28px_rgba(25,20,93,0.18)] sm:size-24"
            />
          </motion.div>

          {services.slice(0, 6).map((service, index) => {
            return (
              <motion.div
                key={service.id}
                animate={{ y: [0, index % 2 === 0 ? -10 : 10, 0] }}
                transition={{
                  duration: 3.4 + index * 0.25,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className={`absolute z-20 ${servicePositions[index]}`}
              >
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="grid size-12 place-items-center text-[#19145d] transition hover:-translate-y-1 sm:size-14 lg:size-16 xl:size-20"
                    >
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        className="size-10 object-contain drop-shadow-[0_12px_18px_rgba(25,20,93,0.18)] sm:size-12 lg:size-14 xl:size-16"
                      />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    side="right"
                    align="center"
                    sideOffset={8}
                    className="z-50 w-56 rounded-xl border border-[#19145d]/10 bg-white/95 p-4 shadow-xl backdrop-blur-sm"
                  >
                    <p className="font-display text-sm font-extrabold text-[#19145d]">
                      {service.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#19145d]/70">
                      {service.subtitle}
                    </p>
                    <Link
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#19145d] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#241d7a]"
                    >
                      Go to {service.title.split(" ")[0]!}
                      <ArrowRightIcon className="size-3" />
                    </Link>
                  </PopoverContent>
                </Popover>
              </motion.div>
            );
          })}

          <motion.div
            animate={{ rotate: [0, 12, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            className="absolute bottom-6 right-5 text-[#19145d]/55 sm:bottom-10 sm:right-10"
          >
            {/* <SparklesIcon className="size-11 sm:size-14" /> */}
          </motion.div>

          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ x: [0, 18, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute left-[22%] top-[42%] size-2 rounded-full bg-white shadow-[0_0_18px_white]"
            />
            <motion.div
              animate={{ y: [0, -18, 0], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.4, repeat: Infinity }}
              className="absolute right-[28%] top-[37%] size-2 rounded-full bg-[#fb9700] shadow-[0_0_18px_#fb9700]"
            />
            <motion.div
              animate={{ x: [0, -14, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 3.8, repeat: Infinity }}
              className="absolute bottom-[32%] left-[37%] size-1.5 rounded-full bg-white shadow-[0_0_14px_white]"
            />
            <motion.div
              animate={{ y: [0, 14, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 4.2, repeat: Infinity }}
              className="absolute bottom-[45%] right-[16%] size-1.5 rounded-full bg-white shadow-[0_0_14px_white]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
