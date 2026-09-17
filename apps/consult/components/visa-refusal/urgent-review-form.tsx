import React from "react";

export default function UrgentReviewForm() {
  return (
    <section className="flex w-full flex-col items-center pb-12 pt-0 font-sans sm:pb-14 sm:pt-0 lg:pb-16 lg:pt-0">
      <div className="mb-10 max-w-4xl px-4 text-center sm:mb-12">
        <div className="mb-4 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#8A8A8A]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-[#E88A23]"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>

          <span>ACT NOW</span>
        </div>

        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          <span className="text-[#2B2B5C]">Your 28-Day Clock</span>
          <br />
          <span className="text-[#E88A23]">Is Running</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#666666]">
          Tell us about your refusal and we&apos;ll assess your review options
          urgently. We respond to every ART enquiry within hours — not days.
        </p>
      </div>

      <div className="relative w-full max-w-3xl px-4">
        <div className="mb-0 h-1 w-full rounded-t-md bg-gradient-to-r from-[#7B2CBF] to-[#F08A24]" />

        <div className="rounded-b-xl rounded-tr-xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.08)] md:p-10">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#F5D6B3] bg-[#FFFBF5] p-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E88A23"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-0.5 shrink-0"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>

            <p className="text-sm font-medium leading-snug text-[#E88A23] md:text-base">
              If you have just received a refusal, you may have as few as 28
              days to lodge your ART review.{" "}
              <br className="hidden md:block" />
              Please contact us immediately.
            </p>
          </div>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-lg bg-[#FBE8D8] px-6 py-5 text-gray-500 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg bg-[#FBE8D8] px-6 py-5 text-gray-500 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50"
            />

            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              className="w-full rounded-lg bg-[#FBE8D8] px-6 py-5 text-gray-500 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50"
            />

            <textarea
              placeholder="Briefly describe your situation – visa type, refusal reason, date of refusal, and whether you are currently in Australia..."
              rows={4}
              className="w-full resize-none rounded-lg bg-[#FBE8D8] px-6 py-5 text-gray-500 placeholder-[#A89A8F] transition focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50"
            />

            <button
              type="button"
              className="w-full rounded-full bg-[#E88A23] py-5 text-lg font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#d67714]"
            >
              Send Urgent Review Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}