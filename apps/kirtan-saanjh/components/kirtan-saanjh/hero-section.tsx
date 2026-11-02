"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import EventInfoBar from "./event-info-bar";
import { Button } from "@workspace/ui/components/button";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

interface HeroContent {
  welcomeText?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  pillars?: { icon: string; label: string }[];
  backgroundImage?: string;
  instrumentsImage?: string;
  ctaButtons?: { label: string; href: string; variant?: string }[];
}

const DEFAULT_PILLARS = [
  { icon: "/kirtan-saanjh/icons/lotus.png", alt: "Devotion", label: "DEVOTION" },
  { icon: "/kirtan-saanjh/icons/med.png", alt: "Meditation", label: "MEDITATION" },
  { icon: "/kirtan-saanjh/icons/peace.png", alt: "Peace", label: "PEACE" },
  { icon: "/kirtan-saanjh/icons/music.png", alt: "Music", label: "MUSIC" },
  { icon: "/kirtan-saanjh/icons/community.png", alt: "Community", label: "COMMUNITY" },
];

export default function KirtanSaanjhHero(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("hero");
    const c = (content?.data ?? {}) as HeroContent;
    const pillars = c.pillars ?? DEFAULT_PILLARS.map((p) => ({ icon: p.icon, label: p.label }));

    return (
        <div className="w-full">
            <section className="relative w-full flex flex-col items-center overflow-hidden min-h-0 md:min-h-dvh pt-18">
                <Image
                    src={c.backgroundImage || "/kirtan-saanjh/hero.jpg"}
                    alt="Kirtan Saanjh background"
                    fill
                    className="object-cover object-[center_83%]"
                    priority
                />

                <div className="absolute inset-0 bg-[rgba(15,8,2,0.52)]" />

                <div className="relative z-10 flex flex-col items-center w-full px-6 md:px-16 pt-10 pb-8 gap-0 ">

                    <p className="italic text-center font-serif text-[#D4AF6A] tracking-[0.04em] mb-0.5 text-[clamp(1rem,2vw,1.3rem)]">
                        {c.welcomeText || "Welcome to"}
                    </p>

                    <h1 className="text-center font-serif text-[#E8C56A] font-bold leading-[1.1] tracking-[0.02em] mb-2.5"
                        style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", textShadow: "0 2px 20px rgba(212,175,106,0.4)" }}
                    >
                        {c.title || "Kirtan Saanjh"}
                    </h1>

                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-[60px] h-px bg-gradient-to-r from-transparent to-[#D4AF6A]" />
                        <span className="text-[#D4AF6A] text-base">✦</span>
                        <div className="w-[60px] h-px bg-gradient-to-l from-transparent to-[#D4AF6A]" />
                    </div>

                    <p className="text-center text-white font-bold tracking-[0.2em] uppercase mb-2 text-[clamp(0.85rem,3.5vw,1.3rem)]">
                        {c.subtitle || "Where Music Becomes Meditation"}
                    </p>

                    <p className="text-center text-white/85 leading-[1.65] max-w-[898px] mb-1.5 text-[clamp(0.85rem,3vw,1.25rem)]">
                        {c.description ||
                            "A soulful gathering of devotional music, classical melodies, meditation, and mindful connection creating a space to pause, reflect, and journey inward towards peace and self-realisation."}
                    </p>

                    <div className="flex items-start justify-center gap-3 sm:gap-6 mb-4">
                        {pillars.map((p, i) => {
                            const fb = i < DEFAULT_PILLARS.length ? DEFAULT_PILLARS[i] : DEFAULT_PILLARS[0];
                            return (
                            <div key={p.label || fb!.label} className="flex flex-col items-center gap-1.5">
                                <div className="w-9 h-9 flex items-center justify-center">
                                    <Image src={p.icon || fb!.icon} alt={p.label || fb!.label} width={28} height={28} />
                                </div>
                                <span className="text-white/80 text-[0.58rem] tracking-[0.15em] uppercase font-semibold">
                                    {p.label || fb!.label}
                                </span>
                            </div>
                            );
                        })}
                    </div>

                    <div className="relative w-full max-w-[680px] aspect-video h-auto opacity-78">
                        <Image
                            src={c.instrumentsImage || "/kirtan-saanjh/instruments.png"}
                            alt="Musical instruments — tanpura, tabla, sitar, diya"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <EventInfoBar />

                    <div className="flex flex-row items-center gap-2 w-full sm:w-auto px-6 sm:px-0">
                        {(c.ctaButtons || [
                            { label: "Reserve Your Place", href: "https://event.adxps.com.au/events/kirtan-saanjh-sydney", variant: "primary" },
                            { label: "Join the Community", href: "/community-form", variant: "secondary" },
                        ]).map((btn) => (
                            <Link key={btn.href} href={btn.href} className="flex-1 sm:flex-none">
                                <Button
                                    className={`font-bold uppercase cursor-pointer text-white text-[0.65rem] sm:text-sm leading-tight w-full sm:w-[226px] h-12 px-2 sm:px-6 py-1.5 rounded-xl transition-colors ${
                                        btn.variant === "primary"
                                            ? "bg-[#1a1a4e] hover:bg-[#2a2a6e]"
                                            : "bg-[rgba(20,12,4,0.55)] hover:bg-white/10 border border-white"
                                    }`}
                                >
                                    {btn.label}
                                </Button>
                            </Link>
                        ))}
                    </div>
                </div>

            </section>
        </div>
    );
}
