import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  Plane,
  Clock,
  Briefcase,
  BriefcaseBusiness,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

type VisaPathway = {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  accent: {
    border: string;
    text: string;
    gradientFrom: string;
  };
};

const visaPathways: VisaPathway[] = [
  {
    id: "student",
    icon: GraduationCap,
    label: "STUDY",
    title: "Student Visa",
    description:
      "Study at a CRICOS-registered institution in Australia. Includes part-time work rights and pathway to Graduate Visa.",
    ctaLabel: "Enquiry now",
    ctaHref: "/student-visa",
    imageSrc: "/images/visa-pathway-student.png",
    accent: {
      border: "#ee8a26",
      text: "#ee8a26",
      gradientFrom: "#f3a94a",
    },
  },
  {
    id: "visitor",
    icon: Plane,
    label: "VISIT",
    title: "Visitor Visa",
    description:
      "Visit Australia for tourism, family visits or short-term travel with the right visitor pathway.",
    ctaLabel: "Enquiry now",
    ctaHref: "/visitor-visa",
    imageSrc: "/images/visa-pathway-visitor.png",
    accent: {
      border: "#2fae5b",
      text: "#2fae5b",
      gradientFrom: "#4fd07a",
    },
  },
  {
    id: "temporary-graduate",
    icon: Clock,
    label: "STUDY",
    title: "Temporary Graduate Visa",
    description:
      "Stay in Australia after graduation with temporary work opportunities and post-study pathways.",
    ctaLabel: "Enquiry now",
    ctaHref: "/temporary-graduate-visa",
    imageSrc: "/images/visa-pathway-temporary-graduate.png",
    accent: {
      border: "#8a1f2b",
      text: "#8a1f2b",
      gradientFrom: "#e0566a",
    },
  },
  {
    id: "partner",
    icon: HeartHandshake,
    label: "FAMILY",
    title: "Partner Visa",
    description:
      "Join your partner in Australia and progress through the correct family visa pathway with confidence.",
    ctaLabel: "Enquiry now",
    ctaHref: "/partner-visa",
    imageSrc: "/images/visa-pathway-partner.png",
    accent: {
      border: "#6a5ce0",
      text: "#6a5ce0",
      gradientFrom: "#8b7cf6",
    },
  },
  {
    id: "skilled-nominated",
    icon: BriefcaseBusiness,
    label: "WORK",
    title: "Skilled Nominated Visa",
    description:
      "Apply through a nominated skilled migration pathway and build your future in Australia.",
    ctaLabel: "Enquiry now",
    ctaHref: "/skilled-nominated-visa",
    imageSrc: "/images/visa-pathway-skilled-nominated.png",
    accent: {
      border: "#2fae5b",
      text: "#2fae5b",
      gradientFrom: "#4fd07a",
    },
  },
  {
    id: "skilled-independent",
    icon: Briefcase,
    label: "WORK",
    title: "Skilled Independent Visa",
    description:
      "Explore independent skilled migration options for professionals who meet Australia's requirements.",
    ctaLabel: "Enquiry now",
    ctaHref: "/permanent-residency-visa",
    imageSrc: "/images/visa-pathway-skilled-independent.png",
    accent: {
      border: "#6a5ce0",
      text: "#6a5ce0",
      gradientFrom: "#8b7cf6",
    },
  },
];

export function VisaPathwaySection() {
  return (
    <section
      id="visa-pathway"
      className="relative w-full bg-[#fff7e9] px-6 py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-[80rem]">
        {/* HEADING */}
        <RevealWrapper>
          <h2 className="mb-[24px] text-center text-[32px] font-bold leading-none tracking-tight text-[#29256d] md:text-[36px]">
            Visa Pathway
          </h2>
        </RevealWrapper>

        {/* VISA CARDS */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visaPathways.map((visa, index) => {
            const Icon = visa.icon;
            return (
              <RevealWrapper
                key={visa.id}
                delay={(index % 3) * 0.1}
                className="h-full"
              >
                <article
                  className="group relative mx-auto flex h-full w-full max-w-[476px] flex-col overflow-hidden rounded-2xl border-2 bg-[#e9e9ea] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.25)]"
                  style={{ borderColor: visa.accent.border }}
                >
                  {/* IMAGE HEADER */}
                  <div className="relative h-[230px] w-full">
                    <Image
                      src={visa.imageSrc}
                      alt={visa.title}
                      fill
                      priority={index < 3}
                      quality={100}
                      sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 476px"
                      className="object-cover"
                    />

                    {/* COLOR WASH */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(100deg, ${visa.accent.gradientFrom} 0%, ${visa.accent.gradientFrom}00 55%)`,
                      }}
                    />

                    {/* BOTTOM FADE INTO CARD BODY */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#e9e9ea]" />

                    {/* ICON + LABEL */}
                    <div className="absolute left-6 top-6 flex flex-col items-start gap-2">
                      <Icon
                        className="size-9"
                        style={{ color: visa.accent.text }}
                        strokeWidth={1.75}
                      />
                      <span
                        className="text-sm font-bold tracking-[0.14em]"
                        style={{ color: visa.accent.text }}
                      >
                        {visa.label}
                      </span>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="px-6 pb-7 pt-2">
                    <h3 className="text-2xl font-extrabold leading-snug text-[#241a5e]">
                      {visa.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-[#5b5a63]">
                      {visa.description}
                    </p>
                    <Link
                      prefetch={false}
                      href={visa.ctaHref}
                      className="mt-5 inline-flex items-center gap-1.5 font-bold text-[#ee8a26] hover:underline"
                    >
                      {visa.ctaLabel}
                      <ArrowRight className="size-4" strokeWidth={2.5} />
                    </Link>
                  </div>
                </article>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}