import React from "react";
import Image from "next/image";

export function WhyItMattersBanner() {
  return (
    <section className="w-full px-4 py-8 sm:px-6 sm:py-10 md:px-10 lg:px-16">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[22px] bg-[#8f9099] sm:rounded-[26px] md:rounded-[32px]">
        {/* soft overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(0,0,0,0.06))]" />

        {/* ribbon pattern */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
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

        <div className="relative flex flex-col items-center px-4 py-10 text-center sm:px-8 sm:py-12 md:px-12 md:py-16 lg:px-16">
          <div className="mb-3 flex items-center justify-center gap-2 sm:mb-4">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 object-contain"
            />
            <span className="text-[12px] font-bold tracking-[0.15em] text-[#241a5e] sm:text-sm sm:tracking-[0.18em]">
              WHY IT MATTERS
            </span>
          </div>

          <h2 className="max-w-5xl text-[30px] font-extrabold leading-[1.15] text-[#241a5e] sm:text-[38px] md:text-[48px] lg:text-[56px]">
            What Is RPL and How Do We Use It To Help You
          </h2>

          <p className="mt-6 max-w-5xl text-[15px] leading-8 text-white sm:text-[18px] md:text-[20px] md:leading-[1.9]">
            RPL stands for Recognition of Prior Learning, which is an
            assessment process that uses your already existing skills,
            knowledge and experience to achieve a formal qualification or units
            of competency in place of study.
          </p>

          <p className="mt-7 max-w-4xl text-[15px] leading-8 text-white sm:text-[18px] md:text-[20px] md:leading-[1.9]">
            RPL is a method of assessment that makes formal qualifications more
            accessible to people already in the workforce, building their
            careers.
          </p>
        </div>
      </div>
    </section>
  );
}