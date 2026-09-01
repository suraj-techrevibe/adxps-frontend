import React from "react";

export default function UrgentReviewForm() {
  return (
    <section className="w-full py-16 font-sans flex flex-col items-center">
      {/* Header Section */}
      <div className="text-center max-w-4xl px-4 mb-12">
        <div className="flex items-center justify-center gap-2 mb-4 text-[#8A8A8A] uppercase tracking-widest text-sm font-semibold">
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

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          <span className="text-[#2B2B5C]">Your 28-Day Clock</span>
          <br />
          <span className="text-[#E88A23]">Is Running</span>
        </h1>

        <p className="mt-6 text-lg text-[#666666] max-w-2xl mx-auto leading-relaxed">
          Tell us about your refusal and we&apos;ll assess your review options
          urgently. We respond to every ART enquiry within hours — not days.
        </p>
      </div>

      {/* Form Card Container */}
      <div className="relative w-full max-w-3xl px-4">
        {/* Top Gradient Bar */}
        <div className="h-1 w-full rounded-t-md bg-gradient-to-r from-[#7B2CBF] to-[#F08A24] mb-0"></div>

        <div className="bg-white rounded-b-xl rounded-tr-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-6 md:p-10">
          {/* Warning Box */}
          <div className="flex items-start gap-3 border border-[#F5D6B3] bg-[#FFFBF5] rounded-lg p-5 mb-8">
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
              className="shrink-0 mt-0.5"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p className="text-sm md:text-base text-[#E88A23] font-medium leading-snug">
              If you have just received a refusal, you may have as few as 28
              days to lodge your ART review.{" "}
              <br className="hidden md:block" />
              Please contact us immediately.
            </p>
          </div>

          {/* Form Fields */}
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#FBE8D8] rounded-lg px-6 py-5 text-gray-500 placeholder-[#A89A8F] focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 transition"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#FBE8D8] rounded-lg px-6 py-5 text-gray-500 placeholder-[#A89A8F] focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 transition"
            />

            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              className="w-full bg-[#FBE8D8] rounded-lg px-6 py-5 text-gray-500 placeholder-[#A89A8F] focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 transition"
            />

            <textarea
              placeholder="Briefly describe your situation – visa type, refusal reason, date of refusal =, and whether your are currently in Australia..."
              rows={4}
              className="w-full bg-[#FBE8D8] rounded-lg px-6 py-5 text-gray-500 placeholder-[#A89A8F] focus:outline-none focus:ring-2 focus:ring-[#E88A23]/50 transition resize-none"
            />

            <button
              type="button"
              className="w-full bg-[#E88A23] hover:bg-[#d67714] text-white font-bold text-lg py-5 rounded-full transition-colors duration-200 shadow-sm"
            >
              Send Urgent Review Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
