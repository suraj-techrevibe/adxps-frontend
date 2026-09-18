import React from "react";
import Image from "next/image";

export default function ExpertGuidanceSection() {
  return (
    <section className="w-full pb-10 pt-0 font-sans text-[#2A2A5A] min-[390px]:pb-12 sm:pb-14 md:pb-16 xl:pb-20">
      <div className="mx-auto w-full max-w-[80rem] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#666666] min-[390px]:text-[11px] sm:mb-4 sm:text-[13px] sm:tracking-widest">
          <Image
            src="/images/rpl-simple-steps-icon.png"
            alt=""
            width={20}
            height={20}
            className="h-[17px] w-[17px] shrink-0 object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
          />

          <span>EXPERT GUIDANCE</span>
        </div>

        <div className="grid grid-cols-1 gap-9 sm:gap-10 md:gap-12 xl:grid-cols-2 xl:gap-20">
          <div className="flex min-w-0 flex-col">
            <h1 className="mb-4 text-[28px] font-bold leading-[1.1] min-[390px]:text-[30px] sm:mb-5 sm:text-[36px] md:text-[42px] xl:mb-6 xl:text-5xl">
              We Help You Plan Your Finances
            </h1>

            <p className="mb-4 text-[14px] leading-6 text-[#666666] min-[390px]:text-[15px] sm:mb-5 sm:text-[16px] sm:leading-7 md:text-[18px] xl:mb-6 xl:text-xl xl:leading-relaxed">
              The cost of studying abroad extends well beyond tuition; without
              a clear plan, it catches most students off guard.
            </p>

            <p className="mb-6 text-[13px] leading-6 text-[#666666] min-[390px]:text-[14px] sm:mb-7 sm:text-[15px] sm:leading-7 md:text-[17px] xl:mb-10 xl:text-lg xl:leading-relaxed">
              AD Consult creates proper cost breakdowns for shortlisted
              universities and identifies available scholarships that students
              are genuinely competitive for. Later, we guide you through
              education loan options and prepare required documents. Get your
              documentation and visa application requirements right with our
              experts.
            </p>

            <h2 className="mb-5 text-[18px] font-bold leading-snug min-[390px]:text-[19px] sm:text-[21px] md:mb-7 md:text-[23px] xl:mb-8 xl:text-2xl">
              Studying abroad is an investment. We help you make it a sound one.
            </h2>

            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 xl:gap-6">
              <div className="flex h-full min-w-0 flex-col rounded-[14px] border border-gray-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] min-[390px]:p-4 sm:rounded-xl sm:p-5 md:p-6">
                <div className="mb-3 flex items-start gap-2.5 sm:mb-4 sm:gap-3">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-[17px] w-[17px] shrink-0 min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="break-words text-[13px] font-bold leading-tight text-[#1E3A8A] min-[390px]:text-[14px] sm:text-[16px] md:text-lg">
                    Personal or family savings
                  </h3>
                </div>

                <p className="break-words text-[10.5px] leading-[1.55] text-[#666666] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:text-center md:text-sm md:leading-relaxed">
                  Bank statements showing funds held for a minimum period,
                  translated and certified where required, in the right format
                  for the Department or institution.
                </p>
              </div>

              <div className="flex h-full min-w-0 flex-col rounded-[14px] border border-gray-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] min-[390px]:p-4 sm:rounded-xl sm:p-5 md:p-6">
                <div className="mb-3 flex items-start gap-2.5 sm:mb-4 sm:gap-3">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-[17px] w-[17px] shrink-0 min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="break-words text-[13px] font-bold leading-tight text-[#1E3A8A] min-[390px]:text-[14px] sm:text-[16px] md:text-lg">
                    Education loans
                  </h3>
                </div>

                <p className="break-words text-[10.5px] leading-[1.55] text-[#666666] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:text-center md:text-sm md:leading-relaxed">
                  Loan approval or sanction letters from a recognised financial
                  institution, showing the loan covers tuition and living costs.
                </p>
              </div>

              <div className="flex h-full min-w-0 flex-col rounded-[14px] border border-gray-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] min-[390px]:p-4 sm:rounded-xl sm:p-5 md:p-6">
                <div className="mb-3 flex items-start gap-2.5 sm:mb-4 sm:gap-3">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-[17px] w-[17px] shrink-0 min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="break-words text-[13px] font-bold leading-tight text-[#1E3A8A] min-[390px]:text-[14px] sm:text-[16px] md:text-lg">
                    Sponsor income &amp; assets
                  </h3>
                </div>

                <p className="break-words text-[10.5px] leading-[1.55] text-[#666666] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:text-center md:text-sm md:leading-relaxed">
                  Where a parent, relative or organisation is sponsoring you,
                  we advise on the income and asset evidence required to show
                  genuine capacity to support you.
                </p>
              </div>

              <div className="flex h-full min-w-0 flex-col rounded-[14px] border border-gray-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(42,42,90,0.16)] min-[390px]:p-4 sm:rounded-xl sm:p-5 md:p-6">
                <div className="mb-3 flex items-start gap-2.5 sm:mb-4 sm:gap-3">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F29120"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[2px] h-[17px] w-[17px] shrink-0 min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-6 sm:w-6"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                  <h3 className="break-words text-[13px] font-bold leading-tight text-[#1E3A8A] min-[390px]:text-[14px] sm:text-[16px] md:text-lg">
                    Scholarship or government funding
                  </h3>
                </div>

                <p className="break-words text-[10.5px] leading-[1.55] text-[#666666] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:text-center md:text-sm md:leading-relaxed">
                  Confirmation letters and funding schedules for students on a
                  scholarship, government loan or DFAT/ Defence-sponsored place.
                </p>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5 min-[390px]:gap-6 sm:gap-7 md:gap-8 xl:gap-10">
            <div className="w-full overflow-hidden rounded-[16px] bg-[#2A2A5A] sm:rounded-xl">
              <div className="p-4 min-[390px]:p-5 sm:p-6 md:p-8 xl:p-10">
                <h2 className="mb-5 text-center text-[20px] font-bold leading-tight text-white min-[390px]:text-[21px] sm:mb-7 sm:text-[24px] md:text-[26px] xl:mb-10 xl:text-3xl">
                  Scholarship Types We Help With
                </h2>

                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 xl:grid-cols-1 xl:gap-8">
                  <div className="flex min-w-0 items-start gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] p-3 min-[390px]:p-3.5 sm:gap-3 sm:p-4 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-5 w-5 shrink-0 min-[390px]:h-6 min-[390px]:w-6 sm:h-7 sm:w-7"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="break-words text-[12px] font-bold leading-tight text-white min-[390px]:text-[13px] sm:text-[16px] xl:text-lg">
                        Merit-Based Scholarships
                      </h3>

                      <p className="mt-1 break-words text-[10px] leading-[1.5] text-gray-300 min-[390px]:text-[10.5px] sm:text-[12.5px] sm:leading-5 xl:text-base xl:leading-relaxed">
                        Academic excellence awards from universities
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] p-3 min-[390px]:p-3.5 sm:gap-3 sm:p-4 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-5 w-5 shrink-0 min-[390px]:h-6 min-[390px]:w-6 sm:h-7 sm:w-7"
                    >
                      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                      <path d="M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="break-words text-[12px] font-bold leading-tight text-white min-[390px]:text-[13px] sm:text-[16px] xl:text-lg">
                        Government Scholarships
                      </h3>

                      <p className="mt-1 break-words text-[10px] leading-[1.5] text-gray-300 min-[390px]:text-[10.5px] sm:text-[12.5px] sm:leading-5 xl:text-base xl:leading-relaxed">
                        AAS, Commonwealth, Fulbright, Chevening
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] p-3 min-[390px]:p-3.5 sm:gap-3 sm:p-4 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-5 w-5 shrink-0 min-[390px]:h-6 min-[390px]:w-6 sm:h-7 sm:w-7"
                    >
                      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="break-words text-[12px] font-bold leading-tight text-white min-[390px]:text-[13px] sm:text-[16px] xl:text-lg">
                        Need-Based &amp; Diversity Awards
                      </h3>

                      <p className="mt-1 break-words text-[10px] leading-[1.5] text-gray-300 min-[390px]:text-[10.5px] sm:text-[12.5px] sm:leading-5 xl:text-base xl:leading-relaxed">
                        Grants targeting South Asian and Nepali students
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] p-3 min-[390px]:p-3.5 sm:gap-3 sm:p-4 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F29120"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-5 w-5 shrink-0 min-[390px]:h-6 min-[390px]:w-6 sm:h-7 sm:w-7"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>

                    <div className="min-w-0">
                      <h3 className="break-words text-[12px] font-bold leading-tight text-white min-[390px]:text-[13px] sm:text-[16px] xl:text-lg">
                        Research &amp; Institutional Grants
                      </h3>

                      <p className="mt-1 break-words text-[10px] leading-[1.5] text-gray-300 min-[390px]:text-[10.5px] sm:text-[12.5px] sm:leading-5 xl:text-base xl:leading-relaxed">
                        PhD and Masters by Research funding
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[16px] border-2 border-[#F29120] p-4 text-center min-[390px]:p-5 sm:rounded-xl sm:p-6 md:p-8">
              <p className="mb-4 text-[16px] font-medium leading-snug text-[#F29120] min-[390px]:text-[17px] sm:mb-5 sm:text-[19px] md:mb-6 md:text-2xl">
                Get your personalised study budget
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
                plan today
              </p>

              <button className="inline-flex min-h-[48px] w-full max-w-[260px] items-center justify-center gap-2 rounded-lg border-2 border-[#2A2A5A] px-4 py-3 text-[14px] font-semibold text-[#2A2A5A] transition-colors hover:bg-gray-50 min-[390px]:max-w-[280px] min-[390px]:text-[15px] sm:w-auto sm:max-w-none sm:px-8 sm:text-lg">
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
                  className="h-[17px] w-[17px] shrink-0 sm:h-5 sm:w-5"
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