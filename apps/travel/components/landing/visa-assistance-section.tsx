"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@workspace/ui/components/button";

// Mirror of ServicesSection — cards/images flipped left↔right, heading on right
// ServicesSection: heading left 2%, cards left 20-50%, images right of cards
// Visa section:    heading left 55.4%, cards left 18-48%, images LEFT of cards
const CARDS = [
  {
    title: "Affordable Visa Fees",
    text: "We make visa assistance accessible to all with transparent, competitive pricing. No hidden fees — just clear, straightforward support at every step of your application.",
    bg: "#F7941E",
    titleColor: "#151515",
    textColor: "#424141",
    image: "/images/approved.png",
    // Card mirrored from ServicesSection card 1 (was left 24.1%)
    pos: { left: "43.6%", top: "11.4%" },
    // Image mirrored from ServicesSection img 1 (was left 58.8%) — now LEFT of card
    imgPos: { left: "24%", top: "0%" },
  },
  {
    title: "Personalized Consultation",
    text: "Our experienced visa consultants work with you one-on-one to understand your travel goals and guide you through every requirement — so nothing gets missed.",
    bg: "#2A2662",
    titleColor: "#FFBD59",
    textColor: "#FFBD59",
    image: "/images/passport.png",
    // Card mirrored from ServicesSection card 2 (was left 49.4%)
    pos: { left: "18.4%", top: "47.4%" },
    // Image mirrored from ServicesSection img 2 (was left 82.6%)
    imgPos: { left: "0.2%", top: "29.4%" },
  },
  {
    title: "Hassle-Free Process",
    text: "From document preparation to submission tracking, we handle the complexity so you can focus on planning your trip. Your visa journey, simplified.",
    bg: "#C5C2C2",
    titleColor: "#2A2662",
    textColor: "#2A2662",
    image: "/images/passport2.png",
    // Card mirrored from ServicesSection card 3 (was left 20%)
    pos: { left: "47.7%", top: "66.3%" },
    // Image mirrored from ServicesSection img 3 (was left 53.7%)
    imgPos: { left: "29.1%", top: "80.1%" },
  },
];

export function VisaAssitanceSection() {
  const searchParams = new URLSearchParams({ purpose: "Update on my travel visa" });

  return (
    <section id="visa-assistance" className="relative bg-[#FEF5E6] w-full overflow-hidden my-6 sm:my-10 lg:my-24">

      {/* Low-opacity decorative bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/how-to-bg.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% auto",
          backgroundPosition: "center 60%",
          opacity: 0.15,
        }}
      />

      {/* ── Desktop scattered layout (lg+) ── */}
      {/* max-w wrapper first so paddingTop % is computed against 1280px, not the full-screen section width */}
      <div className="hidden lg:block w-full max-w-[80rem] mx-auto">
        <div className="relative w-full" style={{ paddingTop: "55%" }}>
          <div className="absolute inset-0">

            {/* Heading text — RIGHT side, mirrored from ServicesSection's left 2% */}
            <div
              className="absolute"
              style={{
                left: "55.4%",
                top: "33.8%",
                width: "42.6%",
                padding: 5,
                borderRadius: 13,
                background: "linear-gradient(104.27deg, rgba(42, 38, 98, 0.5) 8.09%, rgba(247, 148, 30, 0.5) 95.29%)",
              }}
            >
              <div
                className="flex flex-col items-center text-center px-8 gap-1 w-full"
                style={{ borderRadius: 8, background: "var(--background)" }}
              >
                <p className="text-xs font-semibold tracking-widest text-[#F7941E] uppercase">
                  Visa Assistance
                </p>
                <h2 className="font-semibold text-[#2A2662]" style={{ fontSize: "clamp(20px, 2.5vw, 32px)", lineHeight: 1.1 }}>
                  Simplify Your Travel Visa
                </h2>
                <p className="text-[#737373]" style={{ fontSize: "clamp(12px, 1.5vw, 20px)", lineHeight: 1.4, marginTop: 8 }}>
                  Worried about your travel visa? Our expert team navigates the process for you — smooth, fast, and stress-free.
                </p>
                <Link prefetch={false} href={`/contact?${searchParams.toString()}`} className="mt-3 mb-1">
                  <Button className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-lg px-6">
                    Contact now
                  </Button>
                </Link>
              </div>
            </div>

            {/* Cards + images */}
            {CARDS.map((card, i) => (
              <React.Fragment key={card.title}>
                {/* Card */}
                <div
                  className="absolute flex flex-col items-center justify-center text-center px-4 py-3 rounded-[30px]"
                  style={{
                    left: card.pos.left,
                    top: card.pos.top,
                    width: "32.3%",
                    background: card.bg,
                    zIndex: 10,
                  }}
                >
                  <p className="font-semibold" style={{ color: card.titleColor, fontSize: "clamp(12px, 1.5vw, 20px)" }}>
                    {card.title}
                  </p>
                  <p className="mt-1" style={{ color: card.textColor, fontSize: "clamp(9px, 1.1vw, 14px)", lineHeight: 1.4 }}>
                    {card.text}
                  </p>
                </div>

                {/* Floating image — to the LEFT of card (mirrored from ServicesSection) */}
                <div
                  className="absolute overflow-hidden"
                  style={{
                    left: card.imgPos.left,
                    top: card.imgPos.top,
                    width: "17.2%",
                    aspectRatio: "220 / 138",
                    borderRadius: "clamp(16px, 4vw, 56px)",
                    zIndex: i === 1 ? 5 : 8,
                  }}
                >
                  <Image src={card.image} alt={card.title} fill className="object-cover" sizes="20vw" />
                </div>
              </React.Fragment>
            ))}

            {/* Arrows — mirrored from ServicesSection (x → 1280 - x) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1280 704" fill="none" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="va-arrowGrad" x1="91.5%" y1="78%" x2="8.5%" y2="22%">
                  <stop offset="19.72%" stopColor="#2A2662" />
                  <stop offset="70.13%" stopColor="#F7941E" />
                </linearGradient>
                <marker id="va-arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="url(#va-arrowGrad)" />
                </marker>
              </defs>
              {/* Mirror of: Img1 → Card1 */}
              <path d="M417 38 C450 165 505 155 558 130" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
              {/* Mirror of: Card1 → Heading */}
              <path d="M912 80 C985 188 1008 218 942 238" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
              {/* Mirror of: Heading → Card2 */}
              <path d="M709 292 C620 265 612 345 548 378" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
              {/* Mirror of: Card2 → Img2 */}
              <path d="M235 360 C160 338 158 268 123 240" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
              {/* Mirror of: Card3 → Heading */}
              <path d="M1015 567 C1040 548 1032 425 956 449" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
              {/* Mirror of: Card3 → Img3 */}
              <path d="M611 517 C652 556 635 618 593 633" stroke="url(#va-arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#va-arrowHead)" />
            </svg>

          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet layout (< lg) ── */}
      <div className="lg:hidden px-4 sm:px-6 py-10 flex flex-col gap-6">
        <div className="text-center flex flex-col gap-2 mb-2">
          <p className="text-xs font-semibold tracking-widest text-[#F7941E] uppercase">Visa Assistance</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#2A2662]">Simplify Your Travel Visa</h2>
          <p className="text-sm text-[#737373] leading-relaxed max-w-md mx-auto">
            Expert guidance, affordable fees, and a hassle-free process — we make visa applications easy.
          </p>
        </div>

        {CARDS.map((card) => (
          <div
            key={card.title}
            className="rounded-[20px] overflow-hidden flex flex-row items-stretch"
            style={{ background: card.bg }}
          >
            <div className="w-[90px] shrink-0 relative">
              <Image src={card.image} alt={card.title} fill className="object-cover" sizes="90px" />
            </div>
            <div className="px-4 py-3 flex flex-col gap-1 justify-center">
              <p className="font-semibold text-sm" style={{ color: card.titleColor }}>{card.title}</p>
              <p className="text-xs leading-relaxed" style={{ color: card.textColor }}>{card.text}</p>
            </div>
          </div>
        ))}

        <div className="text-center mt-2">
          <Link prefetch={false} href={`/contact?${searchParams.toString()}`}>
            <Button className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-lg px-6">Contact now</Button>
          </Link>
        </div>
      </div>

    </section>
  );
}
