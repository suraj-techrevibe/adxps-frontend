import React from "react";

export default function ContactFormSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#d9c59a] py-12 sm:py-16 lg:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at center, transparent 10px, rgba(42, 42, 90, 0.2) 11px, transparent 12px),
            radial-gradient(circle at center, transparent 10px, rgba(42, 42, 90, 0.2) 11px, transparent 12px)
          `,
          backgroundSize: "80px 80px",
          backgroundPosition: "0 0, 40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto h-[310px] w-full max-w-[600px] sm:h-[400px] md:h-[460px] lg:h-[500px]">
            <div className="absolute right-2 top-3 z-20 sm:right-4 sm:top-0 md:right-10">
              <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[#2A9D8F] sm:h-40 sm:w-40 md:h-48 md:w-48">
                <div className="h-[108px] w-[108px] rotate-12 overflow-hidden rounded-lg border-4 border-white bg-white shadow-xl sm:h-36 sm:w-36 md:h-44 md:w-44">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=200"
                    alt="Top view of desk"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-[76%] rounded-[1.35rem] bg-white p-2 shadow-2xl sm:w-2/3 sm:rounded-[1.75rem] sm:p-3 md:w-3/4 md:rounded-[2rem]">
              <div className="h-[220px] w-full overflow-hidden rounded-[1rem] sm:h-[285px] sm:rounded-[1.35rem] md:h-[330px] lg:h-[360px] lg:rounded-[1.5rem]">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=500"
                  alt="Two advisors talking"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute left-1 top-0 z-10 h-[70px] w-[70px] -rotate-12 rounded-[1.3rem] bg-gradient-to-br from-[#F29120] to-[#2A2A5A] shadow-xl sm:-top-6 sm:left-0 sm:h-24 sm:w-24 sm:rounded-[1.75rem] md:-top-10 md:h-32 md:w-32 md:rounded-[2rem]" />

            <div className="absolute bottom-0 left-3 z-20 h-[82px] w-[82px] rotate-12 rounded-[1.3rem] bg-gradient-to-br from-[#2A2A5A] to-[#F29120] shadow-xl sm:left-4 sm:h-28 sm:w-28 sm:rounded-[1.75rem] md:left-10 md:h-36 md:w-36 md:rounded-[2rem]" />
          </div>

          <div className="w-full min-w-0">
            <div className="mb-7 sm:mb-8 lg:mb-10">
              <h2 className="mb-3 text-[28px] font-bold leading-tight text-[#2A2A5A] sm:text-3xl md:text-4xl">
                Send Us a Message
              </h2>

              <p className="text-[15px] leading-7 text-[#6a6a7b] sm:text-[17px] md:text-lg">
                Fill up the form and one of our financial advisers will{" "}
                <br className="hidden md:block" />
                contact you via email.
              </p>
            </div>

            <div className="rounded-xl border border-[#2A2A5A] bg-transparent p-4 sm:rounded-2xl sm:p-6 md:p-8">
              <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:gap-y-8 md:grid-cols-2">
                <div className="relative min-w-0">
                  <label className="absolute -top-2.5 left-3 z-10 bg-[#d9c59a] px-2 text-[11px] font-medium text-[#2A2A5A] sm:text-xs">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#2A2A5A] bg-transparent px-3 py-3 text-[14px] text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="relative min-w-0">
                  <label className="absolute -top-2.5 left-3 z-10 bg-[#d9c59a] px-2 text-[11px] font-medium text-[#2A2A5A] sm:text-xs">
                    Contact Number
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your number"
                    className="w-full rounded-lg border border-[#2A2A5A] bg-transparent px-3 py-3 text-[14px] text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="relative min-w-0">
                  <label className="absolute -top-2.5 left-3 z-10 bg-[#d9c59a] px-2 text-[11px] font-medium text-[#2A2A5A] sm:text-xs">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full rounded-lg border border-[#2A2A5A] bg-transparent px-3 py-3 text-[14px] text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="relative min-w-0">
                  <label className="absolute -top-2.5 left-3 z-10 bg-[#d9c59a] px-2 text-[11px] font-medium text-[#2A2A5A] sm:text-xs">
                    Address
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your address"
                    className="w-full rounded-lg border border-[#2A2A5A] bg-transparent px-3 py-3 text-[14px] text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="relative min-w-0 md:col-span-2">
                  <label className="absolute -top-2.5 left-3 z-10 max-w-[calc(100%-24px)] bg-[#d9c59a] px-2 text-[10px] font-medium leading-4 text-[#2A2A5A] sm:text-xs">
                    Anything else you&apos;d like us to know?
                  </label>

                  <textarea
                    rows={5}
                    placeholder="A brief intro about yourself.."
                    className="w-full resize-none rounded-lg border border-[#2A2A5A] bg-transparent px-3 py-3 text-[14px] text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 sm:px-4 sm:text-base"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-center sm:mt-8 sm:justify-end">
                <button className="w-full max-w-[280px] rounded-lg bg-[#E88A23] px-6 py-3.5 text-[14px] font-semibold tracking-wide text-white shadow-md transition-colors hover:bg-[#d67a16] sm:w-auto sm:max-w-none sm:px-10 sm:py-4 sm:text-base">
                  SEND MESSAGE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}