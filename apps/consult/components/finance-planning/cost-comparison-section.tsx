import React from "react";

const AustraliaFlag = () => (
  <svg
    width="40"
    height="28"
    viewBox="0 0 40 28"
    className="shrink-0 rounded-sm"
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
    className="shrink-0 rounded-sm"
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
    className="shrink-0 rounded-sm"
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
    className={`flex min-w-0 items-center gap-3 rounded-t-xl p-4 sm:gap-4 sm:p-5 md:gap-3 md:p-4 lg:gap-4 lg:p-6 ${bgColor}`}
  >
    {flag}

    <div className="min-w-0">
      <h3 className="text-[20px] font-bold leading-tight text-white sm:text-[22px] md:text-[18px] lg:text-2xl">
        {country}
      </h3>

      <p
        className={`text-[13px] font-medium sm:text-[14px] md:text-[13px] lg:text-base ${textColor}`}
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
  <div className="mt-5 first:mt-0 lg:mt-6">
    <p
      className={`text-[14px] font-medium md:text-[13px] lg:text-base ${
        isOrange ? "text-[#F29120]" : "text-[#666666]"
      }`}
    >
      {label}
    </p>

    <p className="mt-1 break-words text-[18px] font-bold leading-tight text-[#2A2A5A] md:text-[17px] lg:text-xl">
      {value}
    </p>
  </div>
);

export default function CostComparisonSection() {
  return (
    <section className="w-full py-12 font-sans sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12 lg:mb-16">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666] sm:mb-4 sm:text-sm sm:tracking-widest">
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
              className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="8" y1="6" x2="16" y2="6" />
              <circle cx="9" cy="14" r="1" />
              <circle cx="15" cy="14" r="1" />
              <path d="M9 18h6" />
            </svg>

            <span>ESTIMATED ANNUAL COSTS</span>
          </div>

          <h1 className="max-w-4xl text-[30px] font-bold leading-[1.12] text-[#2A2A5A] sm:text-[36px] md:text-[42px] lg:text-5xl">
            Understand the Real Cost Before You Go
          </h1>

          <p className="mt-4 max-w-4xl text-[15px] leading-7 text-[#666666] sm:mt-5 sm:text-[17px] md:text-[18px] lg:mt-6 lg:text-xl lg:leading-relaxed">
            Figures are indicative annual averages. Your AD Consult advisor
            will build a personalised budget based on your course, city, and
            lifestyle.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5 lg:mb-10 lg:gap-8">
          <div className="flex min-w-0 flex-col">
            <CardHeader
              flag={<AustraliaFlag />}
              country="Australia"
              currency="AUD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />

            <div className="mt-5 sm:mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />

              <div className="mt-5 lg:mt-6">
                <p className="text-[14px] font-medium text-[#666666] md:text-[13px] lg:text-base">
                  OSHC Insurance
                </p>

                <p className="mt-1 text-[18px] font-bold leading-tight text-[#2A2A5A] md:text-[17px] lg:text-xl">
                  $300 – $600
                </p>
              </div>

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <CardHeader
              flag={<UKFlag />}
              country="UK"
              currency="AUD/Year"
              bgColor="bg-[#F29120]"
              textColor="text-[#333333]"
            />

            <div className="mt-5 sm:mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />

              <div className="mt-5 lg:mt-6">
                <p className="text-[14px] font-medium text-[#666666] md:text-[13px] lg:text-base">
                  OSHC Insurance
                </p>

                <p className="mt-1 text-[18px] font-bold leading-tight text-[#2A2A5A] md:text-[17px] lg:text-xl">
                  $300 – $600
                </p>
              </div>

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <CardHeader
              flag={<USAFlag />}
              country="America"
              currency="USD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />

            <div className="mt-5 sm:mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />

              <div className="mt-5 lg:mt-6">
                <p className="text-[14px] font-medium text-[#666666] md:text-[13px] lg:text-base">
                  OSHC Insurance
                </p>

                <p className="mt-1 text-[18px] font-bold leading-tight text-[#2A2A5A] md:text-[17px] lg:text-xl">
                  $300 – $600
                </p>
              </div>

              <DataRow
                label="Work Rights"
                value="48 Hrs / Fortnight"
                isOrange
              />
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-[14px] leading-6 text-[#666666] sm:mt-10 sm:text-[15px] md:text-base lg:text-lg">
          * All figures are indicative estimates and vary by institution, city,
          and course. Consult our advisor for a personalised breakdown.
        </p>
      </div>
    </section>
  );
}