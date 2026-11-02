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

        <div className="relative z-10 mx-auto w-full max-w-[90rem] px-3 pb-9 pt-9 min-[390px]:px-4 min-[390px]:pb-10 min-[390px]:pt-10 sm:px-6 sm:pb-12 sm:pt-12 md:px-8 md:pb-14 lg:px-10 xl:px-6 xl:pb-10 xl:pt-12">
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 md:gap-12 xl:grid-cols-[0.95fr_1.05fr] xl:gap-16">
            <div className="relative mx-auto h-[360px] w-full max-w-[560px] min-[390px]:h-[390px] sm:h-[455px] sm:max-w-[620px] md:h-[500px] xl:mx-0 xl:h-[570px] xl:max-w-none">
              <div className="absolute left-4 top-0 z-20 h-[76px] w-[76px] rotate-45 overflow-hidden rounded-[18px] border-[3px] border-white bg-white shadow-[0_12px_25px_rgba(42,42,90,0.18)] min-[390px]:left-6 min-[390px]:h-[84px] min-[390px]:w-[84px] sm:h-[100px] sm:w-[100px] sm:rounded-[22px] md:h-[110px] md:w-[110px] xl:-top-[82px] xl:left-[80px] xl:h-[118px] xl:w-[118px] xl:rounded-[26px] xl:border-[4px]">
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

              <div className="absolute right-2 top-0 z-30 min-[390px]:right-4 sm:right-8 xl:-top-[78px] xl:right-[4px]">
                <div className="relative flex h-[112px] w-[112px] items-center justify-center rounded-full bg-[#12aaa6] min-[390px]:h-[125px] min-[390px]:w-[125px] sm:h-[150px] sm:w-[150px] md:h-[170px] md:w-[170px] xl:h-[188px] xl:w-[188px]">
                  <div className="relative h-[104px] w-[104px] rotate-[10deg] overflow-hidden rounded-[14px] border-[4px] border-white bg-white shadow-[0_12px_25px_rgba(42,42,90,0.18)] min-[390px]:h-[116px] min-[390px]:w-[116px] sm:h-[140px] sm:w-[140px] sm:rounded-[18px] md:h-[158px] md:w-[158px] xl:h-[176px] xl:w-[176px] xl:border-[5px]">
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

              <div className="absolute left-1/2 top-[118px] w-[94%] -translate-x-1/2 min-[390px]:top-[130px] min-[390px]:w-[92%] sm:top-[145px] sm:w-[86%] md:top-[155px] md:w-[82%] xl:left-[64px] xl:top-[125px] xl:w-[480px] xl:translate-x-0">
                <div className="relative aspect-[1.41/1] w-full overflow-hidden rounded-[20px] shadow-[0_16px_34px_rgba(42,42,90,0.16)] sm:rounded-[24px] xl:rounded-[26px]">
                  <Image
                    src="/images/finance-consultation-meeting.png"
                    alt="Financial consultation meeting"
                    fill
                    priority
                    sizes="(max-width: 1279px) 90vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="absolute bottom-2 left-[72px] z-20 h-[78px] w-[78px] rotate-45 overflow-hidden rounded-[18px] border-[3px] border-white bg-white shadow-[0_12px_25px_rgba(42,42,90,0.18)] min-[390px]:left-[88px] min-[390px]:h-[86px] min-[390px]:w-[86px] sm:bottom-3 sm:left-[115px] sm:h-[105px] sm:w-[105px] sm:rounded-[22px] md:h-[115px] md:w-[115px] xl:bottom-[2px] xl:left-[170px] xl:h-[125px] xl:w-[125px] xl:rounded-[26px] xl:border-[4px]">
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

            <div className="mx-auto w-full max-w-[760px] xl:mx-0 xl:max-w-[620px]">
              <div className="text-center xl:text-left">
                <h2 className="text-[28px] font-bold leading-[1.1] tracking-tight text-[#2A2A5A] min-[390px]:text-[30px] sm:text-[32px] md:text-[34px]">
                  Send Us a Message
                </h2>

                <p className="mx-auto mt-2 max-w-[520px] text-[14px] leading-6 text-[#6a6a7b] min-[390px]:text-[15px] sm:text-[16px] sm:leading-7 md:text-[17px] xl:mx-0">
                  Fill up the form and one of our financial advisers will
                  <br className="hidden sm:block" />
                  contact you via email.
                </p>
              </div>

              <div className="mt-7 rounded-[14px] border border-white/80 bg-white/[0.04] p-4 backdrop-blur-[1px] min-[390px]:mt-8 min-[390px]:p-5 sm:mt-9 sm:p-6 md:mt-10 md:p-7 xl:mt-10">
                <div className="grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 md:gap-y-7">
                  <div className="relative min-w-0">
                    <label className="absolute -top-[8px] left-3 z-10 bg-[#e7c98f] px-2 text-[11px] font-medium text-[#2A2A5A] min-[390px]:text-[12px] sm:text-[13px]">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="h-[54px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[14px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] min-[390px]:h-[56px] min-[390px]:text-[15px] sm:h-[58px] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[8px] left-3 z-10 bg-[#e7c98f] px-2 text-[11px] font-medium text-[#2A2A5A] min-[390px]:text-[12px] sm:text-[13px]">
                      Contact Number
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your number"
                      className="h-[54px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[14px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] min-[390px]:h-[56px] min-[390px]:text-[15px] sm:h-[58px] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[8px] left-3 z-10 bg-[#e7c98f] px-2 text-[11px] font-medium text-[#2A2A5A] min-[390px]:text-[12px] sm:text-[13px]">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="h-[54px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[14px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] min-[390px]:h-[56px] min-[390px]:text-[15px] sm:h-[58px] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <label className="absolute -top-[8px] left-3 z-10 bg-[#e7c98f] px-2 text-[11px] font-medium text-[#2A2A5A] min-[390px]:text-[12px] sm:text-[13px]">
                      Address
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your address"
                      className="h-[54px] w-full rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 text-[14px] text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] min-[390px]:h-[56px] min-[390px]:text-[15px] sm:h-[58px] sm:text-[16px]"
                    />
                  </div>

                  <div className="relative min-w-0 md:col-span-2">
                    <label className="absolute -top-[8px] left-3 z-10 max-w-[calc(100%-24px)] bg-[#e7c98f] px-2 text-[10px] font-medium text-[#2A2A5A] min-[390px]:text-[11px] sm:text-[13px]">
                      Anything else you&apos;d like us to know?
                    </label>

                    <textarea
                      rows={5}
                      placeholder="A brief intro about yourself.."
                      className="h-[140px] w-full resize-none rounded-[10px] border border-[#2A2A5A] bg-transparent px-4 py-5 text-[14px] leading-6 text-[#2A2A5A] outline-none placeholder:text-[#68687b] transition-colors focus:border-[#F29120] focus:ring-1 focus:ring-[#F29120] min-[390px]:h-[145px] min-[390px]:text-[15px] sm:h-[150px] sm:text-[16px]"
                    />
                  </div>
                </div>

                <div className="mt-7 flex justify-center sm:mt-8">
                  <button
                    type="button"
                    className="inline-flex min-h-[52px] w-full max-w-[260px] items-center justify-center rounded-[8px] bg-[#F29120] px-6 text-[14px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dd7e16] min-[390px]:max-w-[280px] min-[390px]:text-[15px] sm:min-h-[56px] sm:px-8 sm:text-[16px]"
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