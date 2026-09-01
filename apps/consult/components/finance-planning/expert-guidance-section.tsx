import React from "react";

export default function ExpertGuidanceSection() {
  return (
    <section className="w-full bg-white py-20 font-sans text-[#2A2A5A]">
      <div className="max-w-[80rem] mx-auto px-6">
        {/* Top Header */}
        <div className="flex items-center gap-2 mb-4 text-[#666666] uppercase tracking-widest text-sm font-semibold">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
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
          <span>EXPERT GUIDANCE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left Column */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              We Help You Plan Your Finances
            </h1>

            <p className="text-xl text-[#666666] leading-relaxed mb-6">
              The cost of studying abroad extends well beyond tuition; without
              a clear plan, it catches most students off guard.
            </p>

            <p className="text-lg text-[#666666] leading-relaxed mb-10">
              AD Consult creates proper cost breakdowns for shortlisted
              universities and identifies available scholarships that students
              are genuinely competitive for. Later, we guide you through
              education loan options and prepare required documents. Get your
              documentation and visa application requirements right with our
              experts.
            </p>

            <h2 className="text-2xl font-bold mb-8">
              Studying abroad is an investment. We help you make it a sound
              one.
            </h2>

            {/* Grid of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <h3 className="font-bold text-[#1E3A8A] text-lg">
                    Personal or family savings
                  </h3>
                </div>
                <p className="text-[#666666] leading-relaxed text-center text-sm">
                  Bank statements showing funds held for a minimum period,
                  translated and certified where required, in the right format
                  for the Department or institution.
                </p>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <h3 className="font-bold text-[#1E3A8A] text-lg">
                    Education loans
                  </h3>
                </div>
                <p className="text-[#666666] leading-relaxed text-center text-sm">
                  Loan approval or sanction letters from a recognised financial
                  institution, showing the loan covers tuition and living costs.
                </p>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <h3 className="font-bold text-[#1E3A8A] text-lg">
                    Sponsor income & assets
                  </h3>
                </div>
                <p className="text-[#666666] leading-relaxed text-center text-sm">
                  Where a parent, relative or organisation is sponsoring you, we
                  advise on the income and asset evidence required to show
                  genuine capacity to support you.
                </p>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <h3 className="font-bold text-[#1E3A8A] text-lg">
                    Scholarship or government funding
                  </h3>
                </div>
                <p className="text-[#666666] leading-relaxed text-center text-sm">
                  Confirmation letters and funding schedules for students on a
                  scholarship, government loan or DFAT/ Defence-sponsored place.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-10">
            {/* Scholarship Types Card */}
            <div className="bg-[#2A2A5A] rounded-xl overflow-hidden w-full">
              <div className="p-8 md:p-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">
                  Scholarship Types We Help With
                </h2>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-1"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                    <div>
                      <h3 className="font-bold text-white text-lg">
                        Merit-Based Scholarships
                      </h3>
                      <p className="text-gray-300">
                        Academic excellence awards from universities
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-1"
                    >
                      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                      <path d="M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
                    </svg>
                    <div>
                      <h3 className="font-bold text-white text-lg">
                        Government Scholarships
                      </h3>
                      <p className="text-gray-300">
                        AAS, Commonwealth, Fulbright, Chevening
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-1"
                    >
                      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
                    </svg>
                    <div>
                      <h3 className="font-bold text-white text-lg">
                        Need-Based & Diversity Awards
                      </h3>
                      <p className="text-gray-300">
                        Grants targeting South Asian and Nepali students
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-1"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <div>
                      <h3 className="font-bold text-white text-lg">
                        Research & Institutional Grants
                      </h3>
                      <p className="text-gray-300">
                        PhD and Masters by Research funding
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="border-2 border-[#F29120] rounded-xl p-8 text-center bg-white">
              <p className="text-xl md:text-2xl font-medium text-[#F29120] mb-6 leading-snug">
                Get your personalised study budget
                <br />
                plan today
              </p>
              <button className="border-2 border-[#2A2A5A] text-[#2A2A5A] rounded-lg px-8 py-3 font-semibold text-lg inline-flex items-center gap-2 hover:bg-gray-50 transition-colors">
                Get started today
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
