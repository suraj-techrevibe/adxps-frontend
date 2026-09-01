import React from "react";
import Link from "next/link";

interface ScheduleConsultationCtaProps {
  ctaLabel?: string;
  ctaHref?: string;
}

export function ScheduleConsultationCta({
  ctaLabel = "Schedule a consultation",
  ctaHref = "#",
}: ScheduleConsultationCtaProps) {
  return (
    <section className="w-full bg-[#2b2170] py-16 md:py-20">
      <div className="mx-auto flex max-w-[80rem] flex-col items-center px-6 text-center">
        <h2 className="max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-[42px]">
          Schedule a <span className="text-[#ee8a26]">Consultation</span> With
          One of Our Experts Today!
        </h2>

        <Link
          href={ctaHref}
          className="mt-8 inline-flex items-center bg-gradient-to-r from-[#f5a53f] to-[#ee8a26] px-9 py-4 text-lg font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 6% 100%, 0% 55%)",
          }}
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
