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
      text: "#9a4d00",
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
      text: "#166534",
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
      text: "#7f1d1d",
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
      text: "#4338a8",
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
      border: "#159a91",
      text: "#0f6f68",
      gradientFrom: "#52cfc5",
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
      border: "#3778d6",
      text: "#2455a4",
      gradientFrom: "#6ba4ef",
    },
  },
];

export function VisaPathwaySection() {
  return (
    <section
      id="visa-pathway"
      className="relative w-full bg-[#fff7e9] px-6 pb-12 pt-0 md:pb-16 md:pt-0"
    >
      <div className="mx-auto w-full max-w-[80rem]">
        <RevealWrapper>
          <h2 className="mb-[24px] text-center text-[32px] font-bold leading-none tracking-tight text-[#29256d] md:text-[36px]">
            Visa Pathway
          </h2>
        </RevealWrapper>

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
                  className="group relative mx-auto flex h-full w-full max-w-[476px] flex-col overflow-hidden rounded-2xl border-2 bg-[#e9e9ea] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,0.32)]"
                  style={{ borderColor: visa.accent.border }}
                >
                  <div className="relative h-[230px] w-full overflow-hidden">
                    <Image
                      src={visa.imageSrc}
                      alt={visa.title}
                      fill
                      priority={index < 3}
                      quality={100}
                      sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 476px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(100deg, ${visa.accent.gradientFrom} 0%, ${visa.accent.gradientFrom}00 55%)`,
                      }}
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#e9e9ea]" />

                    <div className="absolute left-6 top-6 z-10 inline-flex flex-col items-start gap-2">
                      <Icon
                        className="size-9 self-center transition-transform duration-300 ease-out group-hover:scale-110"
                        style={{ color: visa.accent.text }}
                        strokeWidth={2}
                      />

                      <span
                        className="text-left text-sm font-bold tracking-[0.14em]"
                        style={{ color: visa.accent.text }}
                      >
                        {visa.label}
                      </span>
                    </div>
                  </div>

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

                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2.5}
                      />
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