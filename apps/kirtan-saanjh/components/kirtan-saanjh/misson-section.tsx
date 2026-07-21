"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

function Reveal({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}): React.ReactElement {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}


interface WhyContent {
  whyLabel?: string;
  whyHeading?: string;
  whyDescription?: string;
  whyBullets?: string[];
  missionLabel?: string;
  missionHeading?: string;
  missionDescription?: string;
  missionListItems?: string[];
  backgroundImage?: string;
  diyaImage?: string;
}

function DiyaMark({ image }: { image?: string }): React.ReactElement {
    return (
        <div className="relative flex md:flex-col items-center justify-center gap-3 py-4 md:py-0 md:w-28 md:flex-shrink-0 md:self-stretch">
            <div className="h-px w-16 md:h-14 md:w-px bg-[#D4AF6A]/40" />
            <div className="relative size-28 flex-shrink-0">
                <div className="absolute inset-[-16px] rounded-full bg-[radial-gradient(closest-side,rgba(212,175,106,0.35),transparent)]" />
                <Image src={image || "/kirtan-saanjh/diya.png"} alt="Diya" fill className="object-contain" />
            </div>
            <div className="h-px w-16 md:h-14 md:w-px bg-[#D4AF6A]/40" />
        </div>
    );
}

export default function KirtanWhySection(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("why");
    const c = (content?.data ?? {}) as WhyContent;

    return (
        <section className="relative w-full min-h-[500px] md:min-h-[600px]">
            <Image src={c.backgroundImage || "/kirtan-saanjh/why.jpg"} alt="" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
            <div className="relative flex flex-col md:flex-row items-stretch">
                <div className="flex-1 min-w-0 px-8 py-20 md:px-14 md:py-28">
                    <div className="max-w-[420px] mx-auto">
                        <Reveal>
                            <span className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-[#D4AF6A]">
                                {c.whyLabel || "Our Why"}
                            </span>
                        </Reveal>

                        <Reveal delay={0.05}>
                            <h2 className="mt-2 text-[1.6rem] font-semibold leading-[1.2] text-white md:text-[1.9rem]">
                                {c.whyHeading || "A Moment of Stillness,<br />A Journey Within."}
                            </h2>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-4 text-[0.88rem] leading-[1.75] text-white/70">
                                {c.whyDescription ||
                                    "Life away from home carries its own quiet weight — new surroundings, work pressure, missing the comfort of belonging. Kirtan Saanjh is a pause in that noise, where melody becomes meditation and silence leads you home."}
                            </p>
                        </Reveal>

                        <Reveal delay={0.18}>
                            <div className="mt-6 space-y-2">
                                {(c.whyBullets ?? [
                                    "A place to slow down.",
                                    "To find stillness.",
                                    "To reconnect with yourself.",
                                ]).map((line) => (
                                    <p
                                        key={line}
                                        className="flex items-center gap-2.5 text-sm leading-relaxed text-white/85"
                                    >
                                        <span className="size-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#D4AF6A" }} />
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>

                <DiyaMark image={c.diyaImage} />

                <div className="flex-1 min-w-0 px-8 py-20 md:px-14 md:py-28">
                    <div className="max-w-[420px] mx-auto">
                        <Reveal>
                            <span className="text-[0.62rem] font-bold uppercase tracking-[0.24em]" style={{ color: "#F7941E" }}>
                                {c.missionLabel || "Our Mission"}
                            </span>
                        </Reveal>

                        <Reveal delay={0.05}>
                            <h2 className="mt-2 text-[1.6rem] font-semibold leading-[1.2] text-white md:text-[1.9rem]">
                                {c.missionHeading || "Peace, Connection & Self-Realisation."}
                            </h2>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-4 text-[0.88rem] leading-[1.75] text-white/70">
                                {c.missionDescription ||
                                    "Music isn't just something to listen to — it's a journey to experience. Through kirtan, meditation, and yogic principles, we build gatherings that nurture mindfulness and compassion, extending that care to children through HORAC Nepal."}
                            </p>
                        </Reveal>

                        <Reveal delay={0.18}>
                            <ul className="mt-6 space-y-2.5">
                                {(c.missionListItems ?? [
                                    "Music", "Meditation", "Community", "Service",
                                ]).map((label) => (
                                    <li
                                        key={label}
                                        className="flex items-center gap-2.5 text-sm text-white/80"
                                    ><span className="size-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#F7941E" }} />
                                        {label}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </div>

            <svg className="absolute -bottom-[1px] left-0 w-full pointer-events-none z-20" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: "clamp(24px, 5vw, 50px)" }}>
                <path d="M0 20 Q360 60 720 30 Q1080 0 1440 40 L1440 60 L0 60 Z" fill="#F5EDD8" />
            </svg>
        </section>
    );
}
