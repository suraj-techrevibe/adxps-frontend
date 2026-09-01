import React from "react";

export default function ImportantBanner() {
  return (
    <section className="w-full py-10 flex justify-center">
      <div className="relative w-full max-w-[80rem] mx-auto px-6 overflow-hidden rounded-[40px] bg-[#45494E]">
        {/* Background Wavy Lines (Subtle Pattern) */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M0 20 Q 25 40, 50 20 T 100 20"
              fill="none"
              stroke="#8a8a8a"
              strokeWidth="0.5"
            />
            <path
              d="M0 40 Q 25 60, 50 40 T 100 40"
              fill="none"
              stroke="#8a8a8a"
              strokeWidth="0.5"
            />
            <path
              d="M0 60 Q 25 80, 50 60 T 100 60"
              fill="none"
              stroke="#8a8a8a"
              strokeWidth="0.5"
            />
            <path
              d="M0 80 Q 25 100, 50 80 T 100 80"
              fill="none"
              stroke="#8a8a8a"
              strokeWidth="0.5"
            />
          </svg>
        </div>

        {/* Main Content */}
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 p-8 md:p-14 lg:p-16">
          {/* Left Text Block */}
          <div className="w-full lg:max-w-3xl">
            {/* Small Header */}
            <div className="flex items-center gap-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2B2B5C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                <line x1="8" y1="6" x2="16" y2="6"></line>
                <circle cx="9" cy="14" r="1"></circle>
                <circle cx="15" cy="14" r="1"></circle>
                <path d="M9 18h6"></path>
              </svg>
              <span className="text-sm font-bold tracking-[0.2em] text-[#2B2B5C] uppercase">
                Important
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#2B2B5C] mb-6 tracking-tight">
              Deadlines are fixed and short
            </h2>

            {/* Paragraph Text */}
            <p className="text-lg md:text-xl text-[#E0E0E0] leading-relaxed">
              Review deadlines are typically counted in days, not weeks, from the
              date on your refusal letter, and cannot be extended once missed.
              If you&apos;ve received a refusal or cancellation notice, contact us
              the same day so we can confirm your deadline before it passes.
            </p>
          </div>

          {/* Right Button Block */}
          <div className="w-full lg:w-auto flex-shrink-0 flex justify-start lg:justify-end">
            <button className="w-full lg:w-auto bg-[#2B2B5C] hover:bg-[#1f1f47] transition-colors duration-300 text-white text-base md:text-lg font-medium py-3 px-8 rounded-full shadow-lg">
              Book urgent consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
