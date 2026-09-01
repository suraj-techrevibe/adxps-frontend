import React from "react";

export default function FinancePlanningSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#2A2A5A] to-[#1E1E45] py-24 text-white">
      {/* Background Image Placeholder */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://placehold.co/1920x800/3b3b6d/3b3b6d')",
        }}
        aria-hidden="true"
      ></div>

      <div className="relative z-10 mx-auto flex max-w-[80rem] flex-col items-center gap-16 px-6 lg:flex-row lg:items-start">
        {/* Left Column */}
        <div className="w-full lg:w-1/2">
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            We Help You <br /> Plan Your Finances.
          </h1>
          <p className="mb-12 max-w-xl text-xl leading-relaxed text-[#9F9FB8]">
            The cost of studying abroad extends well beyond tuition; without a
            clear plan, it catches most students off guard.
          </p>

          {/* Consultation Fee Box */}
          <div className="inline-block rounded-2xl border border-[#6A5ACD]/80 bg-[#1E1E45] p-6 pr-12 shadow-lg relative">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#6A5ACD] text-2xl text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                  <path d="M12 18V6" />
                </svg>
              </div>

              <div>
                <p className="text-lg font-semibold leading-tight">
                  Consultation Fee
                </p>
                <p className="text-sm font-semibold text-[#9F9FB8]">
                  Fee{" "}
                  <span className="text-2xl font-bold text-[#F28C28]">
                    $150 Only
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#8A8AA0]">
                  then it will be deduct on <br /> actual service activation.
                </p>
              </div>
            </div>

            {/* Decorative Dot */}
            <div className="absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#6A5ACD]"></div>
          </div>
        </div>

        {/* Right Column Card */}
        <div className="w-full lg:w-1/2">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E45]/90 shadow-2xl backdrop-blur-sm">
            {/* Top Gradient Border */}
            <div className="h-1 w-full bg-gradient-to-r from-[#F28C28] to-[#6A5ACD]"></div>

            <div className="p-8 md:p-10">
              <h3 className="mb-8 text-xl font-semibold text-[#F28C28]">
                What We Help Students With
              </h3>

              <div className="space-y-8">
                {/* Item 1: Career Counselling */}
                <div className="flex items-start gap-5 border-b border-white/10 pb-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/20 text-[#F28C28]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="6" />
                      <circle cx="12" cy="12" r="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Career Counselling</h4>
                    <p className="mt-1 text-[#9F9FB8]">
                      Identify your path and country comparison guidance.
                    </p>
                  </div>
                </div>

                {/* Item 2: Admissions Support */}
                <div className="flex items-start gap-5 border-b border-white/10 pb-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#5A9CF8]/20 text-[#5A9CF8]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Admissions Support</h4>
                    <p className="mt-1 text-[#9F9FB8]">
                      University, college and institute application and offer support.
                    </p>
                  </div>
                </div>

                {/* Item 3: Statement Preparation */}
                <div className="flex items-start gap-5 border-b border-white/10 pb-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/20 text-[#F28C28]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Statement Preparation</h4>
                    <p className="mt-1 text-[#9F9FB8]">
                      Genuine student statements, SOPs and essay guidance.
                    </p>
                  </div>
                </div>

                {/* Item 4: Visa Lodgement Support */}
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#5A9CF8]/20 text-[#5A9CF8]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Visa Lodgement Support</h4>
                    <p className="mt-1 text-[#9F9FB8]">
                      Complete visa application, documentation, and lodgement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Wave */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 -mb-px"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 110.5C120 101 240 82 360 82.5C480 83 600 104 720 114.5C840 125 960 125 1080 110.5C1200 96 1320 67 1380 53L1440 39L1440 120L0 120Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
