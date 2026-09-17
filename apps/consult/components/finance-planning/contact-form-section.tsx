import React from "react";
import Image from "next/image";

export default function ContactFormSection() {
  return (
    <section className="relative w-full bg-[#fff7e9]">
      <div className="relative bg-[#e7c98f]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern
                id="finance-contact-pattern"
                width="118"
                height="118"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 59L59 0L118 59L59 118Z"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />

                <circle
                  cx="0"
                  cy="59"
                  r="20"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />

                <circle
                  cx="118"
                  cy="59"
                  r="20"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />

                <circle
                  cx="59"
                  cy="0"
                  r="20"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />

                <circle
                  cx="59"
                  cy="118"
                  r="20"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />

                <path
                  d="M39 59C45 48 51 48 59 59C67 70 73 70 79 59"
                  fill="none"
                  stroke="#fff6dd"
                  strokeWidth="1.2"
                  strokeOpacity="0.52"
                />
              </pattern>
            </defs>

            <rect
              width="100%"
              height="100%"
              fill="url(#finance-contact-pattern)"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[90rem] px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 md:px-8 lg:px-6 lg:pb-10 lg:pt-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-16">
            <div className="relative mx-auto h-[480px] w-full max-w-[650px] sm:h-[530px] lg:mx-0 lg:h-[570px] lg:max-w-none">
              {/* Top-left finance image */}
              <div className="absolute left-6 top-0 z-20 h-[96px] w-[96px] rotate-45 overflow-hidden rounded-[22px] border-[4px] border-white bg-white shadow-[0_14px_30px_rgba(42,42,90,0.2)] sm:h-[110px] sm:w-[110px] lg:-top-[82px] lg:left-[80px] lg:h-[118px] lg:w-[118px] lg:rounded-[26px]">
                <div className="absolute -inset-[30%] -rotate-45">
                  <Image
                    src="/images/finance-budget-planning.png"
                    alt="Budget and financial planning"
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Top-right workspace image */}
              <div className="absolute right-3 top-0 z-30 sm:right-8 lg:-top-[78px] lg:right-[4px]">
                <div className="relative flex h-[145px] w-[145px] items-center justify-center rounded-full bg-[#12aaa6] sm:h-[170px] sm:w-[170px] lg:h-[188px] lg:w-[188px]">
                  <div className="relative h-[134px] w-[134px] rotate-[10deg] overflow-hidden rounded-[18px] border-[5px] border-white bg-white shadow-[0_12px_25px_rgba(42,42,90,0.18)] sm:h-[158px] sm:w-[158px] lg:h-[176px] lg:w-[176px]">
                    <Image
                      src="/images/finance-planning-workspace.png"
                      alt="Financial planning workspace"
                      fill
                      sizes="190px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Main consultation image */}
              <div className="absolute left-0 top-[145px] w-[88%] sm:top-[160px] sm:w-[82%] lg:left-[64px] lg:top-[125px] lg:w-[480px]">
                <div className="relative aspect-[1.41/1] w-full overflow-hidden rounded-[26px] shadow-[0_16px_34px_rgba(42,42,90,0.16)]">
                  <Image
                    src="/images/finance-consultation-meeting.png"
                    alt="Financial consultation meeting"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom finance documents image */}
              <div className="absolute bottom-3 left-[90px] z-20 h-[98px] w-[98px] rotate-45 overflow-hidden rounded-[22px] border-[4px] border-white bg-white shadow-[0_14px_30px_rgba(42,42,90,0.2)] sm:left-[115px] sm:h-[115px] sm:w-[115px] lg:bottom-[2px] lg:left-[170px] lg:h-[125px] lg:w-[125px] lg:rounded-[26px]">
                <div className="absolute -inset-[30%] -rotate-45">
                  <Image
                    src="/images/finance-documents-review.png"
                    alt="Financial documents review"
                    fill
                    sizes="145px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[620px] lg:mx-0">
              <div>
                <h2 className="text-[30px] font-bold leading-[1.1] tracking-tight text-[#2A2A5A] sm:text-[32px] md:text-[34px]">
                  Send Us a Message
                </h2>

                <p className="mt-1 max-w-[520px] text-[16px] leading-[1.5] text-[#6a6a7b] sm:text-[17px]">
                  Fill up the form and one of our financial advisers will
                  <br className="hidden sm:block" />
                  contact you via email.
                </p>
              </div>

              <div className="mt-10 rounded-[12px] border border-white/80 bg-transparent p-5 sm:mt-11 sm:p-6 md:p-7 lg:mt-10">
                <div className="grid grid-cols-1 gap-x-4 gap-y-7 md:grid-cols-2">
                  <div className="relative min-w-0">
                    <label className="absolute -top-[9px] left-3 z-10 bg-[#e7c98f] px-2 text-[12px] font-medium text-[#2A2A5A] sm:text-[13px]">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="h-[58px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[15px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[9px] left-3 z-10 bg-[#e7c98f] px-2 text-[12px] font-medium text-[#2A2A5A] sm:text-[13px]">
                      Contact Number
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your number"
                      className="h-[58px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[15px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[9px] left-3 z-10 bg-[#e7c98f] px-2 text-[12px] font-medium text-[#2A2A5A] sm:text-[13px]">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="h-[58px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[15px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[9px] left-3 z-10 bg-[#e7c98f] px-2 text-[12px] font-medium text-[#2A2A5A] sm:text-[13px]">
                      Address
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your address"
                      className="h-[58px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[15px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0 md:col-span-2">
                    <label className="absolute -top-[9px] left-3 z-10 bg-[#e7c98f] px-2 text-[12px] font-medium text-[#2A2A5A] sm:text-[13px]">
                      Anything else you&apos;d like us to know?
                    </label>

                    <textarea
                      rows={5}
                      placeholder="A brief intro about yourself.."
                      className="h-[150px] w-full resize-none rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 py-5 text-[15px] leading-6 text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] sm:text-[16px]"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    className="inline-flex min-h-[56px] w-full max-w-[280px] items-center justify-center rounded-[8px] bg-[#F29120] px-8 text-[16px] font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#dd7e16]"
                  >
                    SEND MESSAGE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}