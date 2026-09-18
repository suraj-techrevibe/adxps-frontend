import React from "react";
import Image from "next/image";

const AustraliaFlag = () => (
  <svg
    width="40"
    height="28"
    viewBox="0 0 40 28"
    className="h-[20px] w-[29px] shrink-0 rounded-[2px] sm:h-[24px] sm:w-[34px] lg:h-[28px] lg:w-[40px]"
  >
    <rect width="40" height="28" fill="#012169" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#fff" strokeWidth="6" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#C8102E" strokeWidth="3" />
    <path d="M20 0V28M0 14H40" stroke="#fff" strokeWidth="8" />
    <path d="M20 0V28M0 14H40" stroke="#C8102E" strokeWidth="4" />
    <circle cx="30" cy="20" r="4" fill="#fff" />
    <circle cx="30" cy="20" r="2.5" fill="#012169" />
    <circle cx="34" cy="10" r="1.5" fill="#fff" />
    <circle cx="6" cy="4" r="1.5" fill="#fff" />
    <circle cx="10" cy="8" r="1" fill="#fff" />
  </svg>
);

const UKFlag = () => (
  <svg
    width="40"
    height="28"
    viewBox="0 0 40 28"
    className="h-[20px] w-[29px] shrink-0 rounded-[2px] sm:h-[24px] sm:w-[34px] lg:h-[28px] lg:w-[40px]"
  >
    <rect width="40" height="28" fill="#012169" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#fff" strokeWidth="6" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#C8102E" strokeWidth="3" />
    <path d="M20 0V28M0 14H40" stroke="#fff" strokeWidth="8" />
    <path d="M20 0V28M0 14H40" stroke="#C8102E" strokeWidth="4" />
  </svg>
);

const USAFlag = () => (
  <svg
    width="40"
    height="28"
    viewBox="0 0 40 28"
    className="h-[20px] w-[29px] shrink-0 rounded-[2px] sm:h-[24px] sm:w-[34px] lg:h-[28px] lg:w-[40px]"
  >
    <rect width="40" height="28" fill="#fff" />

    {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26].map(
      (y, i) =>
        i % 2 === 0 ? (
          <rect
            key={y}
            x="0"
            y={y}
            width="40"
            height="2"
            fill="#B22234"
          />
        ) : null
    )}

    <rect width="16" height="14" fill="#3C3B6E" />

    {[...Array(3)].map((_, r) =>
      [...Array(4)].map((_, c) => (
        <circle
          key={`${r}-${c}`}
          cx={2 + c * 5}
          cy={2 + r * 5}
          r="1"
          fill="#fff"
        />
      ))
    )}
  </svg>
);

const CardHeader = ({
  flag,
  country,
  currency,
  bgColor,
  textColor,
}: {
  flag: React.ReactNode;
  country: string;
  currency: string;
  bgColor: string;
  textColor: string;
}) => (
  <div
    className={`flex min-w-0 items-center gap-2.5 px-3 py-3 min-[390px]:px-4 min-[390px]:py-3.5 sm:gap-3 sm:px-5 sm:py-4 md:px-4 lg:gap-4 lg:px-6 lg:py-5 ${bgColor}`}
  >
    {flag}

    <div className="min-w-0">
      <h3 className="break-words text-[14px] font-bold leading-tight text-white min-[390px]:text-[15px] sm:text-[18px] md:text-[17px] lg:text-[22px] xl:text-2xl">
        {country}
      </h3>

      <p
        className={`mt-0.5 text-[9px] font-medium min-[390px]:text-[10px] sm:text-[12px] md:text-[11px] lg:text-[14px] xl:text-base ${textColor}`}
      >
        {currency}
      </p>
    </div>
  </div>
);

const DataRow = ({
  label,
  value,
  isOrange,
}: {
  label: string;
  value: string;
  isOrange?: boolean;
}) => (
  <div className="border-b border-[#2A2A5A]/[0.08] py-3 last:border-b-0 min-[390px]:py-3.5 sm:py-4 lg:py-5">
    <p
      className={`text-[9.5px] font-medium leading-[1.35] min-[390px]:text-[10px] sm:text-[12px] md:text-[11px] lg:text-[14px] xl:text-base ${
        isOrange ? "text-[#F29120]" : "text-[#666666]"
      }`}
    >
      {label}
    </p>

    <p className="mt-1 break-words text-[12px] font-bold leading-[1.3] text-[#2A2A5A] min-[390px]:text-[13px] sm:text-[15px] md:text-[14px] lg:text-[18px] xl:text-xl">
      {value}
    </p>
  </div>
);

export default function CostComparisonSection() {
  return (
    <section className="w-full pb-10 pt-0 font-sans min-[390px]:pb-12 sm:pb-14 md:pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-[80rem] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="mb-8 flex flex-col items-center text-center min-[390px]:mb-9 sm:mb-10 md:mb-12 lg:mb-16">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#666666] min-[390px]:text-[11px] sm:mb-4 sm:text-[13px] sm:tracking-widest">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[17px] w-[17px] shrink-0 object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
            />

            <span>ESTIMATED ANNUAL COSTS</span>
          </div>

          <h1 className="max-w-4xl text-[28px] font-bold leading-[1.1] text-[#2A2A5A] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-5xl">
            Understand the Real Cost Before You Go
          </h1>

          <p className="mt-4 max-w-4xl text-[14px] leading-6 text-[#666666] min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[18px] lg:mt-6 lg:text-xl lg:leading-relaxed">
            Figures are indicative annual averages. Your AD Consult advisor
            will build a personalised budget based on your course, city, and
            lifestyle.
          </p>
        </div>

        <div className="mb-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mb-8 sm:gap-5 md:grid-cols-3 md:gap-5 lg:mb-10 lg:gap-8">
          <article className="flex min-w-0 flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_28px_-14px_rgba(42,42,90,0.25)] min-[390px]:rounded-[16px] sm:rounded-[18px]">
            <CardHeader
              flag={<AustraliaFlag />}
              country="Australia"
              currency="AUD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />

            <div className="flex flex-1 flex-col px-3 pb-3 min-[390px]:px-4 min-[390px]:pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />

              <DataRow label="Living" value="$21,000 – $28,000" />

              <DataRow label="OSHC Insurance" value="$300 – $600" />

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </article>

          <article className="flex min-w-0 flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_28px_-14px_rgba(42,42,90,0.25)] min-[390px]:rounded-[16px] sm:rounded-[18px]">
            <CardHeader
              flag={<UKFlag />}
              country="UK"
              currency="AUD/Year"
              bgColor="bg-[#F29120]"
              textColor="text-[#333333]"
            />

            <div className="flex flex-1 flex-col px-3 pb-3 min-[390px]:px-4 min-[390px]:pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />

              <DataRow label="Living" value="$21,000 – $28,000" />

              <DataRow label="OSHC Insurance" value="$300 – $600" />

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </article>

          <article className="flex min-w-0 flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_28px_-14px_rgba(42,42,90,0.25)] min-[360px]:col-span-2 min-[390px]:rounded-[16px] sm:rounded-[18px] md:col-span-1">
            <CardHeader
              flag={<USAFlag />}
              country="America"
              currency="USD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />

            <div className="flex flex-1 flex-col px-3 pb-3 min-[390px]:px-4 min-[390px]:pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />

              <DataRow label="Living" value="$21,000 – $28,000" />

              <DataRow label="OSHC Insurance" value="$300 – $600" />

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </article>
        </div>

        <p className="mx-auto mt-7 max-w-[1000px] text-center text-[11px] leading-5 text-[#666666] min-[390px]:text-[12px] sm:mt-9 sm:text-[14px] sm:leading-6 md:text-[15px] lg:mt-10 lg:text-lg">
          * All figures are indicative estimates and vary by institution, city,
          and course. Consult our advisor for a personalised breakdown.
        </p>
      </div>
    </section>
  );
}