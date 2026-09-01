import React from "react";

import { visaProcessSteps } from "@/constants/rpl";

export function VisaProcessStepsSection() {
  const patternId = "visa-steps-pattern";

  return (
    <section className="relative w-full overflow-hidden bg-[#2b2570] py-20">
      {/* geometric tile pattern background */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id={patternId}
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="50"
              y="0"
              width="70.7"
              height="70.7"
              transform="rotate(45 50 50)"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
            <circle cx="100" cy="0" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
            <circle cx="0" cy="100" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
            <circle cx="100" cy="100" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
          <linearGradient id="visa-steps-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2b2570" stopOpacity="0" />
            <stop offset="70%" stopColor="#221c58" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1a1546" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        <rect width="100%" height="100%" fill="url(#visa-steps-fade)" />
      </svg>

      {/* steps row */}
      <div className="relative mx-auto grid max-w-[80rem] grid-cols-2 gap-y-12 px-6 md:grid-cols-4">
        {visaProcessSteps.map((step) => (
          <div key={step.id} className="flex flex-col items-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#ee8a26] text-2xl font-bold text-white shadow-md">
              {step.number}
            </div>
            <p className="max-w-[220px] text-lg font-extrabold leading-snug text-[#ee8a26]">
              {step.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
