import React from "react";
import Image from "next/image";
import Link from "next/link";

// Types

interface InvolvementCard {
    id: number;
    serial: string;
    heading: string;
    body: string;
    cta: React.ReactNode;
    topOffset: string;
}

// Lotus Icon

function LotusIcon(): React.ReactElement {
    return (
        <Image src="/kirtan-saanjh/icons/lotus.png" alt="Lotus" width={52} height={44} />
    );
}

// Connector SVG

function ConnectorLines(): React.ReactElement {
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
                <Image src="/kirtan-saanjh/leftconnector.png" alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
                <Image src="/kirtan-saanjh/center.png" alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
                <Image src="/kirtan-saanjh/rightconnector.png" alt="" width={200} height={80} className="flex-1 h-auto max-h-[80px] object-contain pointer-events-none" />
            </div>
        </div>
    );
}

// Navy CTA Button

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

// Social pill buttons

const SOCIAL_LINKS: Record<string, string> = {
    Instagram: "https://www.instagram.com/kirtan.saanjh/",
    Facebook: "https://www.facebook.com/profile.php?id=61591241262185",
    TikTok: "https://www.tiktok.com/@kirtan.saanjh",
};

function SocialPillGroup(): React.ReactElement {
    return (
        <div className="flex flex-wrap gap-2">
            {Object.entries(SOCIAL_LINKS).map(([name, url]) => (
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

// Card component

function InvolvementCard({ card }: { card: InvolvementCard }): React.ReactElement {
    return (
        <div
            className="flex flex-col gap-6 rounded-lg w-full md:flex-1 lg:max-w-[356px] h-auto border-[0.5px] border-[#F7941E]/50 px-4 py-4"
            style={{ marginTop: card.topOffset }}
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
            <div className="mt-auto">{card.cta}</div>
        </div>
    );
}

// Cards data

const CARDS: InvolvementCard[] = [
    {
        id: 1,
        serial: "01",
        heading: "Follow the Movement",
        body: "Get updates on future gatherings, volunteering days, and community news across our socials.",
        topOffset: "6px",
        cta: <SocialPillGroup />,
    },
    {
        id: 2,
        serial: "02",
        heading: "Join the Community Group",
        body: "Our WhatsApp community is where events get planned, seats get organised, and the group actually connects between gatherings.",
        topOffset: "30px",
        cta: <NavyButton href="https://chat.whatsapp.com/LdJBcgYXaiZ1VQWvAFuU4e">Join on WhatsApp</NavyButton>,
    },
    {
        id: 3,
        serial: "03",
        heading: "Become a Volunteer",
        body: "Lead a kirtan, welcome guests at the door, help with setup, or capture the evening on camera — there's a role for every kind of hand.",
        topOffset: "6px",
        cta: <NavyButton className="w-full md:w-[270px]" href="#volunteer">Register to Volunteer</NavyButton>,
    },
];


export default function KirtanGetInvolvedSection(): React.ReactElement {
    return (
        <div>
            <section id="community" className="relative w-full overflow-hidden min-h-[500px] md:min-h-[800px] bg-[#F5EDD8]">

                {/* BG image */}
                <Image
                    src="/kirtan-saanjh/involved.jpg"
                    alt="Get involved background"
                    fill
                    className="object-cover object-top"
                    priority
                />

                {/* Light overlay */}
                <div className="absolute inset-0 bg-[#F5EDD8]/45 pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center w-full px-6 md:px-16 pt-20 pb-24">

                    {/* Lotus + label */}
                    <div className="flex flex-col items-center gap-1 mb-4">
                        <LotusIcon />
                        <span className="text-[0.7rem] font-bold tracking-[0.25em] uppercase text-[#F7941E]">
                            Get Involved
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="text-center text-[#1a1a4e] font-semibold leading-tight mb-3 text-2xl md:text-4xl">
                        Three ways to be part of this.
                    </h2>

                    {/* Subtitle */}
                    <p className="text-center text-[#1a1a4e]/80 text-base md:text-lg leading-relaxed max-w-xl mb-8">
                        This movement runs on people who show up — online,
                        in the community group, and on the day itself.
                    </p>

                    {/* Connector lines */}
                    <ConnectorLines />

                    {/* Cards row */}
                    <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl items-start">
                        {CARDS.map((card) => (
                            <InvolvementCard key={card.id} card={card} />
                        ))}
                    </div>

                </div>
            </section>
        </div>
    );
}