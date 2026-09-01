import React from "react";

export default function FinanceThresholdCta() {
  return (
    <section className="w-full bg-[#2A2B5A] relative py-16 md:py-20 overflow-hidden flex items-center justify-center">
      {/* Top Left Swoosh Decoration */}
      <div
        className="absolute -top-16 -left-20 w-[500px] h-[400px] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 500 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 220 C 150 160, 250 50, 300 0 L 0 0 V 220 Z"
            fill="url(#paint0_linear)"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="0"
              y1="220"
              x2="300"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F2891B" stopOpacity="0.8" />
              <stop offset="1" stopColor="#F2891B" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom Right Swoosh Decoration */}
      <div
        className="absolute -bottom-20 -right-20 w-[600px] h-[400px] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M600 0 C 450 50, 350 200, 350 400 L 600 400 V 0 Z"
            fill="url(#paint1_linear)"
          />
          <defs>
            <linearGradient
              id="paint1_linear"
              x1="600"
              y1="0"
              x2="350"
              y2="400"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F2891B" stopOpacity="0.1" />
              <stop offset="1" stopColor="#F2891B" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 tracking-tight">
          Not sure your <span className="text-[#F2891B]">finances</span> meet
          the threshold?
        </h2>

        <p className="text-lg md:text-2xl text-[#7A7A9A] font-medium mb-8 md:mb-10 max-w-5xl">
          Bring your current bank statements or sponsor&apos;s documents and
          we&apos;ll tell you exactly what&apos;s missing.
        </p>

        <button className="relative group transition-transform duration-300 hover:scale-105">
          <div className="absolute inset-0 bg-white rounded-tl-[2.5rem] rounded-bl-[2.5rem] rounded-tr-[0.5rem] rounded-br-[2.5rem] translate-x-[-2px] translate-y-[-2px] z-0"></div>

          <div className="relative z-10 bg-[#F2891B] text-white text-base md:text-lg font-medium py-3 px-8 md:px-10 rounded-tl-[2.5rem] rounded-bl-[2.5rem] rounded-tr-[0.5rem] rounded-br-[2.5rem] shadow-lg">
            Book your consultation
          </div>
        </button>
      </div>
    </section>
  );
}
