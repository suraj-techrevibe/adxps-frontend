import React from "react";

export default function UrgentReviewForm() {
  return (
    <section className="flex w-full flex-col items-center pb-10 pt-2 font-sans min-[390px]:pb-12 sm:pb-14 md:pb-16 lg:pb-16">
      <div className="mb-8 w-full max-w-4xl px-3 text-center min-[390px]:px-4 sm:mb-10 sm:px-6 md:mb-12">
        <div className="mb-3 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A] min-[390px]:text-[11px] sm:mb-4 sm:text-[13px] sm:tracking-widest">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-[15px] w-[15px] text-[#E88A23] sm:h-4 sm:w-4"
            aria-hidden="true"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>

          <span>ACT NOW</span>
        </div>

        <h1 className="text-[30px] font-bold leading-[1.08] tracking-tight min-[390px]:text-[32px] sm:text-[38px] md:text-[44px] lg:text-5xl">
          <span className="text-[#2B2B5C]">Your 28-Day Clock</span>
          <br />
          <span className="text-[#E88A23]">Is Running</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-6 text-[#666666] min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:mt-6 md:text-[18px] md:leading-relaxed">
          Tell us about your refusal and we&apos;ll assess your review options
          urgently. We respond to every ART enquiry within hours — not days.
        </p>
      </div>

      <div className="relative w-full max-w-[80rem] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="h-1 w-full rounded-t-[12px] bg-gradient-to-r from-[#7B2CBF] to-[#F08A24]" />

        <div className="rounded-b-[18px] rounded-tr-[18px] bg-white p-4 shadow-[0_10px_40px_rgba(0,0,0,0.08)] min-[390px]:p-5 sm:p-6 md:rounded-b-[20px] md:rounded-tr-[20px] md:p-8 lg:p-10">
          <div className="relative mb-6 flex w-full items-center gap-3 overflow-hidden rounded-[12px] border border-[#F1AAA4] bg-[#FFF4F3] px-4 py-4 shadow-[0_5px_16px_rgba(197,55,47,0.06)] min-[390px]:px-5 sm:mb-7 sm:px-6 md:mb-8 lg:px-7">
            <div className="absolute bottom-0 left-0 top-0 w-[4px] bg-[#D9433B]" />

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDE2E0] sm:h-10 sm:w-10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#D9433B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
                aria-hidden="true"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>

            <p className="min-w-0 flex-1 text-[12px] font-medium leading-[1.55] text-[#B93630] min-[390px]:text-[13px] sm:text-[14px] md:text-[15px] md:leading-relaxed xl:whitespace-nowrap xl:text-[14px] 2xl:text-[15px]">
              If you have just received a refusal, you may have as few as 28
              days to lodge your ART review. Please contact us immediately.
            </p>
          </div>

          <form className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              <input
                type="text"
                placeholder="Full Name"
                aria-label="Full Name"
                className="min-h-[54px] w-full rounded-[10px] bg-[#FBE8D8] px-4 py-4 text-[14px] text-gray-600 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 min-[390px]:px-5 sm:min-h-[58px] sm:text-[15px] md:px-6 md:py-5"
              />

              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
                className="min-h-[54px] w-full rounded-[10px] bg-[#FBE8D8] px-4 py-4 text-[14px] text-gray-600 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 min-[390px]:px-5 sm:min-h-[58px] sm:text-[15px] md:px-6 md:py-5"
              />
            </div>

            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              aria-label="Phone or WhatsApp"
              className="min-h-[54px] w-full rounded-[10px] bg-[#FBE8D8] px-4 py-4 text-[14px] text-gray-600 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 min-[390px]:px-5 sm:min-h-[58px] sm:text-[15px] md:px-6 md:py-5"
            />

            <textarea
              placeholder="Briefly describe your situation – visa type, refusal reason, date of refusal, and whether you are currently in Australia..."
              aria-label="Describe your situation"
              rows={5}
              className="w-full resize-none rounded-[10px] bg-[#FBE8D8] px-4 py-4 text-[14px] leading-6 text-gray-600 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 min-[390px]:px-5 sm:text-[15px] sm:leading-7 md:px-6 md:py-5"
            />

            <button
              type="button"
              className="min-h-[52px] w-full rounded-full bg-[#E88A23] px-4 py-3.5 text-[14px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d67714] min-[390px]:text-[15px] sm:min-h-[56px] sm:text-[16px] md:min-h-[60px] md:py-5 md:text-lg"
            >
              Send Urgent Review Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}