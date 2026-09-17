import React from "react";
import Image from "next/image";

export default function ExpertGuidanceSection() {
  return (
    <section className="w-full pb-12 pt-0 font-sans text-[#2A2A5A] sm:pb-16 sm:pt-0 lg:pb-20 lg:pt-0">
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666] sm:mb-4 sm:text-sm sm:tracking-widest">
          <Image
            src="/images/rpl-simple-steps-icon.png"
            alt=""
            width={20}
            height={20}
            className="h-[18px] w-[18px] shrink-0 object-contain sm:h-5 sm:w-5"
          />

          <span>EXPERT GUIDANCE</span>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex min-w-0 flex-col">
            <h1 className="mb-4 text-[30px] font-bold leading-[1.12] sm:mb-5 sm:text-[36px] md:text-[42px] lg:mb-6 lg:text-5xl">
              We Help You Plan Your Finances
            </h1>

            <p className="mb-4 text-[16px] leading-7 text-[#666666] sm:mb-5 sm:text-[18px] md:text-[19px] lg:mb-6 lg:text-xl lg:leading-relaxed">
              The cost of studying abroad extends well beyond tuition; without
              a clear plan, it catches most students off guard.
            </p>

            <p className="mb-7 text-[14px] leading-6 text-[#666666] sm:mb-8 sm:text-[16px] sm:leading-7 md:text-[17px] lg:mb-10 lg:text-lg lg:leading-relaxed">
              AD Consult creates proper cost breakdowns for shortlisted
              universities and identifies available scholarships that students
              are genuinely competitive for. Later, we guide you through
              education loan options and prepare required documents. Get your
              documentation and visa application requirements right with our
              experts.
            </p>

            <h2 className="mb-6 text-[20px] font-bold leading-snug sm:text-[22px] md:mb-8 md:text-2xl">
              Studying abroad is an investment. We help you make it a sound one.
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] sm:p-6">
                <div className="mb-3 flex items-start gap-3 sm:mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="text-[16px] font-bold leading-tight text-[#1E3A8A] sm:text-lg">
                    Personal or family savings
                  </h3>
                </div>

                <p className="text-center text-[13px] leading-6 text-[#666666] sm:text-sm sm:leading-relaxed">
                  Bank statements showing funds held for a minimum period,
                  translated and certified where required, in the right format
                  for the Department or institution.
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] sm:p-6">
                <div className="mb-3 flex items-start gap-3 sm:mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="text-[16px] font-bold leading-tight text-[#1E3A8A] sm:text-lg">
                    Education loans
                  </h3>
                </div>

                <p className="text-center text-[13px] leading-6 text-[#666666] sm:text-sm sm:leading-relaxed">
                  Loan approval or sanction letters from a recognised financial
                  institution, showing the loan covers tuition and living costs.
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] sm:p-6">
                <div className="mb-3 flex items-start gap-3 sm:mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="text-[16px] font-bold leading-tight text-[#1E3A8A] sm:text-lg">
                    Sponsor income &amp; assets
                  </h3>
                </div>

                <p className="text-center text-[13px] leading-6 text-[#666666] sm:text-sm sm:leading-relaxed">
                  Where a parent, relative or organisation is sponsoring you,
                  we advise on the income and asset evidence required to show
                  genuine capacity to support you.
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] sm:p-6">
                <div className="mb-3 flex items-start gap-3 sm:mb-4">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="text-[16px] font-bold leading-tight text-[#1E3A8A] sm:text-lg">
                    Scholarship or government funding
                  </h3>
                </div>

                <p className="text-center text-[13px] leading-6 text-[#666666] sm:text-sm sm:leading-relaxed">
                  Confirmation letters and funding schedules for students on a
                  scholarship, government loan or DFAT/ Defence-sponsored place.
                </p>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-7 sm:gap-8 lg:gap-10">
            <div className="w-full overflow-hidden rounded-xl bg-[#2A2A5A]">
              <div className="p-5 sm:p-7 md:p-8 lg:p-10">
                <h2 className="mb-7 text-center text-[22px] font-bold leading-tight text-white sm:mb-8 sm:text-2xl md:text-[26px] lg:mb-10 lg:text-3xl">
                  Scholarship Types We Help With
                </h2>

                <div className="space-y-6 sm:space-y-7 lg:space-y-8">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold leading-tight text-white sm:text-lg">
                        Merit-Based Scholarships
                      </h3>

                      <p className="mt-1 text-[13px] leading-6 text-gray-300 sm:text-[15px] sm:leading-relaxed lg:text-base">
                        Academic excellence awards from universities
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                    >
                      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                      <path d="M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold leading-tight text-white sm:text-lg">
                        Government Scholarships
                      </h3>

                      <p className="mt-1 text-[13px] leading-6 text-gray-300 sm:text-[15px] sm:leading-relaxed lg:text-base">
                        AAS, Commonwealth, Fulbright, Chevening
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                    >
                      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold leading-tight text-white sm:text-lg">
                        Need-Based &amp; Diversity Awards
                      </h3>

                      <p className="mt-1 text-[13px] leading-6 text-gray-300 sm:text-[15px] sm:leading-relaxed lg:text-base">
                        Grants targeting South Asian and Nepali students
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold leading-tight text-white sm:text-lg">
                        Research &amp; Institutional Grants
                      </h3>

                      <p className="mt-1 text-[13px] leading-6 text-gray-300 sm:text-[15px] sm:leading-relaxed lg:text-base">
                        PhD and Masters by Research funding
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-[#F29120] p-5 text-center sm:p-6 md:p-8">
              <p className="mb-5 text-[18px] font-medium leading-snug text-[#F29120] sm:mb-6 sm:text-xl md:text-2xl">
                Get your personalised study budget
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
                plan today
              </p>

              <button className="inline-flex min-h-[50px] w-full max-w-[280px] items-center justify-center gap-2 rounded-lg border-2 border-[#2A2A5A] px-5 py-3 text-[16px] font-semibold text-[#2A2A5A] transition-colors hover:bg-gray-50 sm:w-auto sm:max-w-none sm:px-8 sm:text-lg">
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
                  className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}