import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  GraduationCapIcon,
  HeartHandshakeIcon,
  PlaneIcon,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

type PathwayIcon =
  | "student"
  | "visitor"
  | "temporary"
  | "partner"
  | "nominated"
  | "independent";

type VisaPathway = {
  id: string;
  category: string;
  title: string;
  subclass: string;
  type: string;
  image: string;
  href: string;
  icon: PathwayIcon;
  accent: string;
  pillBackground: string;
  topGradient: string;
  imagePosition: string;
  description: string;
};

const visaPathways: VisaPathway[] = [
  {
    id: "student",
    category: "STUDY",
    title: "Student Visa",
    subclass: "SUBCLASS 500",
    type: "STUDY",
    image: "/images/visa-pathway-student.png",
    href: "/student-visa",
    icon: "student",
    accent: "#ff9418",
    pillBackground: "#ead0aa",
    imagePosition: "62% 40%",
    topGradient:
      "linear-gradient(90deg, #ffbd6b 0%, rgba(255,189,107,0.96) 24%, rgba(255,211,150,0.74) 43%, rgba(255,247,233,0.18) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Study at a CRICOS-registered institution in Australia. Includes part-time work rights and pathway to Graduate Visa.",
  },

  {
    id: "visitor",
    category: "VISIT",
    title: "Visitor Visa",
    subclass: "SUBCLASS 600",
    type: "VISIT",
    image: "/images/visa-pathway-visitor.png",
    href: "/visitor-visa",
    icon: "visitor",
    accent: "#00b82a",
    pillBackground: "#b9dabf",
    imagePosition: "54% 34%",
    topGradient:
      "linear-gradient(90deg, #86edaa 0%, rgba(134,237,170,0.96) 24%, rgba(174,239,194,0.72) 43%, rgba(231,255,239,0.17) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Visit Australia for tourism, family visits or short-term travel with the right visitor pathway.",
  },

  {
    id: "temporary-graduate",
    category: "STUDY",
    title: "Temporary Graduate Visa",
    subclass: "SUBCLASS 485",
    type: "STUDY",
    image: "/images/visa-pathway-temporary-graduate.png",
    href: "/temporary-graduate-visa",
    icon: "temporary",
    accent: "#7b1019",
    pillBackground: "#caaeb0",
    imagePosition: "74% 18%",
    topGradient:
      "linear-gradient(90deg, #ff9da8 0%, rgba(255,157,168,0.96) 24%, rgba(255,191,198,0.72) 43%, rgba(255,235,237,0.17) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Stay in Australia after graduation with temporary work opportunities and post-study pathways.",
  },

  {
    id: "partner",
    category: "FAMILY",
    title: "Partner Visa",
    subclass: "SUBCLASS 820/801",
    type: "PARTNER",
    image: "/images/visa-pathway-partner.png",
    href: "/partner-visa",
    icon: "partner",
    accent: "#79508f",
    pillBackground: "#cdbbd5",
    imagePosition: "58% 28%",
    topGradient:
      "linear-gradient(90deg, #c5a0dc 0%, rgba(197,160,220,0.96) 24%, rgba(218,193,231,0.72) 43%, rgba(245,234,250,0.17) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Join your partner in Australia and progress through the correct family visa pathway with confidence.",
  },

  {
    id: "skilled-nominated",
    category: "WORK",
    title: "Skilled Nominated Visa",
    subclass: "SUBCLASS 190",
    type: "SKILLED",
    image: "/images/visa-pathway-skilled-nominated.png",
    href: "/skilled-nominated-visa",
    icon: "nominated",
    accent: "#1599d1",
    pillBackground: "#b8d8e4",
    imagePosition: "58% 18%",
    topGradient:
      "linear-gradient(90deg, #59c7ef 0%, rgba(89,199,239,0.96) 24%, rgba(159,221,244,0.72) 43%, rgba(231,247,253,0.17) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Apply through a nominated skilled migration pathway and build your future in Australia.",
  },

  {
    id: "skilled-independent",
    category: "WORK",
    title: "Skilled Independent Visa",
    subclass: "SUBCLASS 189",
    type: "SKILLED",
    image: "/images/visa-pathway-skilled-independent.png",
    href: "/permanent-residency-visa",
    icon: "independent",
    accent: "#5140d8",
    pillBackground: "#bbb7dd",
    imagePosition: "62% 20%",
    topGradient:
      "linear-gradient(90deg, #a59aff 0%, rgba(165,154,255,0.96) 24%, rgba(193,185,255,0.72) 43%, rgba(236,233,255,0.17) 63%, rgba(255,255,255,0) 78%)",
    description:
      "Explore independent skilled migration options for professionals who meet Australia’s requirements.",
  },
];

function TemporaryVisaIcon({
  color,
}: {
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 52 52"
      className="h-[42px] w-[42px]"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="16"
        r="8"
        stroke={color}
        strokeWidth="2.4"
      />

      <path
        d="M6 38C7.5 28.5 13 24 20 24C27 24 31.5 27 34 33"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <circle
        cx="38"
        cy="34"
        r="9"
        stroke={color}
        strokeWidth="2.4"
      />

      <path
        d="M38 29V34H42"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SkilledNominatedIcon({
  color,
}: {
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 52 52"
      className="h-[42px] w-[42px]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="13"
        height="13"
        rx="3"
        stroke={color}
        strokeWidth="2.1"
      />

      <rect
        x="31"
        y="7"
        width="13"
        height="13"
        rx="3"
        stroke={color}
        strokeWidth="2.1"
      />

      <rect
        x="7"
        y="31"
        width="13"
        height="13"
        rx="3"
        stroke={color}
        strokeWidth="2.1"
      />

      <rect
        x="31"
        y="31"
        width="13"
        height="13"
        rx="3"
        stroke={color}
        strokeWidth="2.1"
      />

      <path
        d="M20 13H26C29 13 31 15 31 18"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      <path
        d="M38 20V26C38 29 36 31 33 31"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      <path
        d="M31 38H25C22 38 20 36 20 33"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      <path
        d="M13 31V25C13 22 15 20 18 20"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SkilledIndependentIcon({
  color,
}: {
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 52 52"
      className="h-[42px] w-[42px]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 13L24 6L38 13L24 21L10 13Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      <path
        d="M10 13V30L24 38V21"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      <path
        d="M38 13V25"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      <path
        d="M32 34H46"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      <path
        d="M41 29L46 34L41 39"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PathwayIcon({
  type,
  color,
}: {
  type: PathwayIcon;
  color: string;
}) {
  if (type === "student") {
    return (
      <GraduationCapIcon
        className="h-[42px] w-[42px]"
        style={{ color }}
        strokeWidth={2}
      />
    );
  }

  if (type === "visitor") {
    return (
      <PlaneIcon
        className="h-[42px] w-[42px] -rotate-[8deg]"
        style={{ color }}
        strokeWidth={2.2}
      />
    );
  }

  if (type === "temporary") {
    return <TemporaryVisaIcon color={color} />;
  }

  if (type === "partner") {
    return (
      <HeartHandshakeIcon
        className="h-[42px] w-[42px]"
        style={{ color }}
        strokeWidth={2}
      />
    );
  }

  if (type === "nominated") {
    return <SkilledNominatedIcon color={color} />;
  }

  return <SkilledIndependentIcon color={color} />;
}

export function VisaPathwaySection() {
  return (
    <section
      id="visa-pathway"
      className="relative w-full bg-[#fff7e9] px-6 pb-[18px] pt-[12px] md:px-10 md:pb-[22px] md:pt-[14px] xl:px-14"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        {/* HEADING */}
        <RevealWrapper>
          <h2 className="mb-[24px] text-center text-[32px] font-bold leading-none tracking-tight text-[#29256d] md:text-[36px]">
            Visa Pathway
          </h2>
        </RevealWrapper>

        {/* VISA CARDS */}
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[48px] xl:gap-y-[20px]">
          {visaPathways.map((visa, index) => (
            <RevealWrapper
              key={visa.id}
              delay={(index % 3) * 0.1}
              className="h-full"
            >
              <article
                className="group relative mx-auto flex h-full w-full max-w-[476px] flex-col overflow-hidden rounded-[18px] border bg-[#d8d8d8]"
                style={{
                  borderColor: visa.accent,
                }}
              >
                {/* IMAGE HEADER */}
                <div className="relative h-[225px] shrink-0 overflow-hidden">
                  <Image
                    src={visa.image}
                    alt={visa.title}
                    fill
                    priority={index < 3}
                    quality={100}
                    sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 476px"
                    className="object-cover"
                    style={{
                      objectPosition: visa.imagePosition,
                    }}
                  />

                  {/* COLOUR OVERLAY */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: visa.topGradient,
                    }}
                  />

                  {/* TRANSITION INTO GREY */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38px] bg-gradient-to-b from-transparent to-[#d8d8d8]/70" />

                  {/* IMAGE CONTENT */}
                  <div className="relative z-10 flex h-full flex-col px-[28px] pt-[20px] sm:px-[32px]">
                    <PathwayIcon
                      type={visa.icon}
                      color={visa.accent}
                    />

                    <p
                      className="mt-[4px] text-[14px] font-semibold uppercase leading-none"
                      style={{
                        color: visa.accent,
                      }}
                    >
                      {visa.category}
                    </p>

                    <h3 className="mt-[18px] max-w-[275px] text-[27px] font-bold leading-[1.03] tracking-tight text-[#29256d]">
                      {visa.title}
                    </h3>
                  </div>
                </div>

                {/* LOWER AREA */}
                <div className="bg-[#d8d8d8] px-[28px] pb-[22px] pt-[18px] sm:px-[32px]">
                  {/* PILLS */}
                  <div className="grid grid-cols-[1.18fr_0.92fr] gap-[20px]">
                    <span
                      className="flex h-[34px] items-center justify-center rounded-full border border-white px-3 text-[13px] font-semibold"
                      style={{
                        color: visa.accent,
                        backgroundColor: visa.pillBackground,
                      }}
                    >
                      {visa.subclass}
                    </span>

                    <span
                      className="flex h-[34px] items-center justify-center rounded-full border border-white px-3 text-[13px] font-semibold"
                      style={{
                        color: visa.accent,
                        backgroundColor: visa.pillBackground,
                      }}
                    >
                      {visa.type}
                    </span>
                  </div>

                  {/* FIXED DESCRIPTION ROW */}
                  <div className="mt-[17px] min-h-[68px]">
                    <p className="text-[14px] leading-[1.55] text-[#312d6e]">
                      {visa.description}
                    </p>
                  </div>

                  {/* FIXED CHECKLIST ROW */}
                  <div className="mt-[10px] min-h-[91px] space-y-[7px]">
                    <div className="flex items-start gap-[14px]">
                      <CheckIcon
                        className="mt-[2px] h-[17px] w-[17px] shrink-0"
                        style={{
                          color: visa.accent,
                        }}
                        strokeWidth={2.4}
                      />

                      <p className="text-[14px] leading-[1.4] text-[#312d6e]">
                        Universities, TAFEs &amp; VET colleges
                      </p>
                    </div>

                    <div className="flex items-start gap-[14px]">
                      <CheckIcon
                        className="mt-[2px] h-[17px] w-[17px] shrink-0"
                        style={{
                          color: visa.accent,
                        }}
                        strokeWidth={2.4}
                      />

                      <p className="text-[14px] leading-[1.4] text-[#312d6e]">
                        Up to 48 hrs/fortnight work rights
                      </p>
                    </div>

                    <div className="flex items-start gap-[14px]">
                      <CheckIcon
                        className="mt-[2px] h-[17px] w-[17px] shrink-0"
                        style={{
                          color: visa.accent,
                        }}
                        strokeWidth={2.4}
                      />

                      <p className="text-[14px] leading-[1.4] text-[#312d6e]">
                        Partner &amp; dependants can join
                      </p>
                    </div>
                  </div>

                  {/* ENQUIRY — SAME Y POSITION ON EVERY CARD */}
                  <Link
                    prefetch={false}
                    href={visa.href}
                    className="group/link mt-[14px] inline-flex w-fit items-center gap-[16px] text-[16px] font-semibold text-[#ff9418]"
                  >
                    Enquiry now

                    <ArrowRightIcon className="h-[16px] w-[16px] transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}