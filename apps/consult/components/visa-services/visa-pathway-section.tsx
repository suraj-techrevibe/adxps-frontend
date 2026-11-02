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
      className="relative w-full bg-[#fff7e9] px-3 pb-10 pt-0 min-[390px]:px-4 sm:px-6 sm:pb-12 md:px-8 md:pb-16 lg:px-10 xl:px-6"
    >
      <div className="mx-auto w-full max-w-[80rem]">
        <RevealWrapper>
          <h2 className="mb-6 text-center text-[29px] font-bold leading-none tracking-tight text-[#29256d] min-[390px]:text-[31px] sm:mb-7 sm:text-[34px] md:text-[36px]">
            Visa Pathway
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:grid-cols-3 xl:gap-8">
          {visaPathways.map((visa, index) => {
            const Icon = visa.icon;

            return (
              <RevealWrapper
                key={visa.id}
                delay={(index % 3) * 0.1}
                className="h-full"
              >
                <article
                  className="group relative mx-auto flex h-full w-full max-w-[476px] flex-col overflow-hidden rounded-[16px] border-2 bg-[#e9e9ea] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.24)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.30)] sm:rounded-[18px] xl:rounded-2xl"
                  style={{
                    borderColor: visa.accent.border,
                  }}
                >
                  <div className="relative h-[130px] w-full shrink-0 overflow-hidden bg-[#e9e9ea] min-[390px]:h-[140px] sm:h-[175px] md:h-[200px] lg:h-[215px] xl:h-[230px]">
                    <Image
                      src={visa.imageSrc}
                      alt={visa.title}
                      fill
                      priority={index < 3}
                      quality={100}
                      sizes="(max-width: 640px) 48vw, (max-width: 1279px) 46vw, 31vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(100deg, ${visa.accent.gradientFrom} 0%, ${visa.accent.gradientFrom}00 55%)`,
                      }}
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[56px] bg-gradient-to-b from-transparent to-[#e9e9ea] sm:h-[72px] xl:h-24" />

                    <div className="absolute left-3 top-3 z-10 inline-flex flex-col items-start gap-1.5 min-[390px]:left-4 min-[390px]:top-4 sm:left-5 sm:top-5 sm:gap-2 xl:left-6 xl:top-6">
                      <Icon
                        className="h-6 w-6 self-center transition-transform duration-300 ease-out group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8 xl:h-9 xl:w-9"
                        style={{
                          color: visa.accent.text,
                        }}
                        strokeWidth={2}
                      />

                      <span
                        className="text-left text-[9px] font-bold tracking-[0.11em] min-[390px]:text-[10px] sm:text-[12px] sm:tracking-[0.13em] xl:text-sm xl:tracking-[0.14em]"
                        style={{
                          color: visa.accent.text,
                        }}
                      >
                        {visa.label}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 -mt-px flex flex-1 flex-col bg-[#e9e9ea] px-3 pb-4 pt-2 min-[390px]:px-4 min-[390px]:pb-5 sm:px-5 sm:pb-6 sm:pt-3 xl:px-6 xl:pb-7 xl:pt-2">
                    <h3 className="text-[15px] font-extrabold leading-[1.2] text-[#241a5e] min-[390px]:text-[16px] sm:text-[19px] md:text-[21px] xl:text-2xl">
                      {visa.title}
                    </h3>

                    <p className="mt-2 text-[10.5px] leading-[1.5] text-[#5b5a63] min-[390px]:text-[11px] sm:mt-3 sm:text-[13px] sm:leading-6 md:text-[14px] lg:text-[15px] xl:leading-relaxed">
                      {visa.description}
                    </p>

                    <Link
                      prefetch={false}
                      href={visa.ctaHref}
                      className="mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-[11px] font-bold text-[#ee8a26] transition-colors duration-300 hover:text-[#d97706] min-[390px]:text-[12px] sm:pt-5 sm:text-[14px] md:text-[15px] xl:text-base"
                    >
                      {visa.ctaLabel}

                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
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