"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

interface InvolvementCardData {
    serial: string;
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    topOffset?: string;
}

interface GetInvolvedContent {
    label?: string;
    heading?: string;
    subtitle?: string;
    socialLinks?: { name: string; url: string }[];
    cards?: InvolvementCardData[];
    backgroundImage?: string;
    connectorImages?: {
        left?: string;
        center?: string;
        right?: string;
    };
}

const DEFAULT_SOCIAL_LINKS = [
    { name: "Instagram", url: "https://www.instagram.com/kirtan.saanjh/" },
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61591241262185" },
    { name: "TikTok", url: "https://www.tiktok.com/@kirtan.saanjh" },
];

const DEFAULT_CARDS: InvolvementCardData[] = [
    { serial: "01", heading: "Follow the Movement", body: "Get updates on future gatherings, volunteering days, and community news across our socials.", ctaLabel: "", ctaHref: "", topOffset: "6px" },
    { serial: "02", heading: "Join the Community Group", body: "Our WhatsApp community is where events get planned, seats get organised, and the group actually connects between gatherings.", ctaLabel: "Join on WhatsApp", ctaHref: "https://chat.whatsapp.com/LdJBcgYXaiZ1VQWvAFuU4e", topOffset: "30px" },
    { serial: "03", heading: "Become a Volunteer", body: "Lead a kirtan, welcome guests at the door, help with setup, or capture the evening on camera — there's a role for every kind of hand.", ctaLabel: "Register to Volunteer", ctaHref: "#volunteer", topOffset: "6px" },
];

function LotusIcon(): React.ReactElement {
    return (
        <Image src="/kirtan-saanjh/icons/lotus.png" alt="Lotus" width={52} height={44} />
    );
}

function ConnectorLines({ images }: { images?: GetInvolvedContent["connectorImages"] }): React.ReactElement {
    return (
        <div className="relative w-full flex-col items-center hidden md:flex">
            <svg
                viewBox="0 0 900 40"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full pointer-events-none"
                preserveAspectRatio="xMidYMid meet"
            >
                <image href="/kirtan-saanjh/lines.png" x="0" y="0" width="900" height="40" />
            </svg>
            <div className="flex flex-row gap-5 w-full max-w-5xl items-start mx-auto">
                <Image src={images?.left || "/kirtan-saanjh/leftconnector.png"} alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
                <Image src={images?.center || "/kirtan-saanjh/center.png"} alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
                <Image src={images?.right || "/kirtan-saanjh/rightconnector.png"} alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
            </div>
        </div>
    );
}

function NavyButton({ children, className, href }: { children: React.ReactNode; className?: string; href?: string }): React.ReactElement {
    const cls = `w-[206px] h-12 block mx-auto rounded-xl bg-[#1a1a4e] text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 hover:bg-[#2a2a6e] transition-colors border-none text-center leading-[22px] ${className ?? ""}`;

    if (href) {
        return <a href={href} className={cls} target={href.startsWith("#") ? undefined : "_blank"} rel={href.startsWith("#") ? undefined : "noopener noreferrer"}>{children}</a>;
    }

    return (
        <button className={cls}>
            {children}
        </button>
    );
}

function SocialPillGroup({ links }: { links: { name: string; url: string }[] }): React.ReactElement {
    return (
        <div className="flex flex-wrap gap-2">
            {links.map(({ name, url }) => (
                <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#F7941E]/40 text-[#1a1a4e] bg-transparent text-[0.65rem] font-semibold uppercase tracking-wider px-4 py-1.5 hover:bg-[#FFF8F0] transition-colors inline-block"
                >
                    {name}
                </a>
            ))}
        </div>
    );
}

function InvolvementCardEl({ card, socialLinks }: { card: InvolvementCardData; socialLinks: { name: string; url: string }[] }): React.ReactElement {
    const isFirstCard = card.serial === "01" || card.serial === "1";
    return (
        <div
            className="flex flex-col gap-6 rounded-lg w-full md:flex-1 lg:max-w-[356px] h-auto border-[0.5px] border-[#F7941E]/50 px-4 py-4"
            style={{ marginTop: card.topOffset || "6px" }}
        >
            <span className="text-[#1a1a4e] font-light leading-none text-2xl" style={{ fontFamily: "Poppins, sans-serif" }}>
                {card.serial}
            </span>
            <h3 className="text-2xl font-light leading-[20px] text-[#1a1a4e]" style={{ fontFamily: "Poppins, sans-serif" }}>
                {card.heading}
            </h3>
            <p className="text-lg font-normal leading-[27px] text-[#F7941E] grow" style={{ fontFamily: "Poppins, sans-serif" }}>
                {card.body}
            </p>
            <div className="mt-auto">
                {isFirstCard ? (
                    <SocialPillGroup links={socialLinks} />
                ) : (
                    <NavyButton className={card.ctaHref === "#volunteer" ? "w-full md:w-[270px]" : ""} href={card.ctaHref || undefined}>
                        {card.ctaLabel}
                    </NavyButton>
                )}
            </div>
        </div>
    );
}

export default function KirtanGetInvolvedSection(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("get-involved");
    const c = (content?.data ?? {}) as GetInvolvedContent;
    const socialLinks = c.socialLinks ?? DEFAULT_SOCIAL_LINKS;
    const cards = c.cards ?? DEFAULT_CARDS;

    return (
        <div>
            <section id="community" className="relative w-full overflow-hidden min-h-[500px] md:min-h-[800px] bg-[#F5EDD8]">

                <Image
                    src={c.backgroundImage || "/kirtan-saanjh/involved.jpg"}
                    alt="Get involved background"
                    fill
                    className="object-cover object-top"
                    priority
                />

                <div className="absolute inset-0 bg-[#F5EDD8]/45 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center w-full px-6 md:px-16 pt-20 pb-24">

                    <div className="flex flex-col items-center gap-1 mb-4">
                        <LotusIcon />
                        <span className="text-[0.7rem] font-bold tracking-[0.25em] uppercase text-[#F7941E]">
                            {c.label || "Get Involved"}
                        </span>
                    </div>

                    <h2 className="text-center text-[#1a1a4e] font-semibold leading-tight mb-3 text-2xl md:text-4xl">
                        {c.heading || "Three ways to be part of this."}
                    </h2>

                    <p className="text-center text-[#1a1a4e]/80 text-base md:text-lg leading-relaxed max-w-xl mb-8">
                        {c.subtitle || "This movement runs on people who show up — online, in the community group, and on the day itself."}
                    </p>

                    <ConnectorLines images={c.connectorImages} />

                    <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl items-start">
                        {cards.map((card, i) => (
                            <InvolvementCardEl key={i} card={card} socialLinks={socialLinks} />
                        ))}
                    </div>

                </div>
            </section>
        </div>
    );
}