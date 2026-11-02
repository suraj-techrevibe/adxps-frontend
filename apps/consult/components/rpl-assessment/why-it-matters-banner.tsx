import React from "react";
import Image from "next/image";

export function WhyItMattersBanner() {
  return (
    <section className="w-full px-3 py-7 min-[390px]:px-4 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 xl:px-16">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[20px] bg-[#8f9099] min-[390px]:rounded-[22px] sm:rounded-[26px] md:rounded-[30px] xl:rounded-[32px]">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(0,0,0,0.08))]" />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={`left-${i}`}
              d={`M 0 ${350 - i * 20}
                  C ${40 + i * 14} ${255 - i * 10},
                    ${150 + i * 18} ${165 - i * 2},
                    ${325 + i * 24} ${155 + i * 9}
                  C ${560 + i * 18} ${185 + i * 14},
                    ${865 + i * 10} ${315 + i * 11},
                    1440 ${355 - i * 6}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={`right-${i}`}
              d={`M ${880 + i * 24} -20
                  C ${930 + i * 18} ${35 + i * 5},
                    ${1010 + i * 16} ${95 + i * 10},
                    ${1115 + i * 12} ${175 + i * 14}
                  C ${1230 + i * 10} ${255 + i * 11},
                    ${1340 + i * 6} ${330 + i * 7},
                    1440 ${300 + i * 8}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="relative z-10 flex flex-col items-center px-4 py-9 text-center min-[390px]:px-5 min-[390px]:py-10 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:px-16 lg:py-16 xl:py-[70px]">
          <div className="mb-3 flex items-center justify-center gap-2 sm:mb-4">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[18px] w-[18px] object-contain sm:h-5 sm:w-5"
            />

            <span className="text-[11px] font-bold tracking-[0.14em] text-[#241a5e] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
              WHY IT MATTERS
            </span>
          </div>

          <h2 className="max-w-[980px] text-[28px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[48px] xl:text-[56px]">
            What Is RPL and How Do We Use It To Help You
          </h2>

          <p className="mt-5 max-w-[920px] text-[14px] leading-6 text-white/95 min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-7 md:text-[17px] md:leading-8 lg:text-[18px] xl:text-[20px] xl:leading-[1.9]">
            RPL stands for Recognition of Prior Learning, which is an
            assessment process that uses your already existing skills,
            knowledge and experience to achieve a formal qualification or units
            of competency in place of study.
          </p>

          <div className="my-6 h-px w-full max-w-[760px] bg-white/15 sm:my-7 md:my-8" />

          <p className="max-w-[820px] text-[14px] leading-6 text-white/95 min-[390px]:text-[15px] sm:text-[16px] sm:leading-7 md:text-[17px] md:leading-8 lg:text-[18px] xl:text-[20px] xl:leading-[1.9]">
            RPL is a method of assessment that makes formal qualifications more
            accessible to people already in the workforce, building their
            careers.
          </p>
        </div>
      </div>
    </section>
  );
}