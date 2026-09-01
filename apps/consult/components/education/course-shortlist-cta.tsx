import React from "react";
import Link from "next/link";

interface CourseShortlistCtaProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CourseShortlistCta({
  title = "Ready to shortlist a course?",
  description = "Book a consultation and get a shortlist matched to your budget and visa timeline.",
  ctaLabel = "Book your consultation",
  ctaHref = "#",
}: CourseShortlistCtaProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#2b2170] py-16 md:py-20">
      {/* decorative ribbons */}
      <svg
        className="pointer-events-none absolute -left-16 -top-10 h-56 w-72"
        viewBox="0 0 300 220"
        fill="none"
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5c98a" />
            <stop offset="45%" stopColor="#ee8a26" />
            <stop offset="100%" stopColor="#6b3f10" />
          </linearGradient>
        </defs>
        <path
          d="M-40 40 C 40 -10, 80 40, 90 100 C 100 150, 60 190, -20 200 L -40 130 C 20 120, 50 100, 45 80 C 40 55, 10 50, -40 90 Z"
          fill="url(#ribbon-a)"
        />
      </svg>

      <svg
        className="pointer-events-none absolute -bottom-14 -right-10 h-52 w-96"
        viewBox="0 0 420 200"
        fill="none"
      >
        <defs>
          <linearGradient id="ribbon-b" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#f5c98a" />
            <stop offset="45%" stopColor="#ee8a26" />
            <stop offset="100%" stopColor="#6b3f10" />
          </linearGradient>
        </defs>
        <path
          d="M460 150 C 380 210, 300 150, 280 100 C 260 50, 300 10, 380 0 L 400 60 C 340 65, 310 90, 320 115 C 330 140, 370 145, 430 110 Z"
          fill="url(#ribbon-b)"
        />
      </svg>

      {/* content */}
      <div className="relative mx-auto flex max-w-[80rem] flex-col items-center px-6 text-center">
        <h2 className="text-3xl font-extrabold text-[#f0954a] md:text-[42px]">
          {title}
        </h2>

        <p className="mt-4 text-lg text-white/50 md:text-xl">{description}</p>

        <Link
          href={ctaHref}
          className="mt-8 inline-flex items-center bg-gradient-to-r from-[#f5a53f] to-[#ee8a26] px-9 py-4 text-lg font-semibold text-white shadow-md ring-1 ring-white transition-transform hover:scale-[1.02]"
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
