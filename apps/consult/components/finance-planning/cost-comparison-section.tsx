import React from "react";

const AustraliaFlag = () => (
  <svg width="40" height="28" viewBox="0 0 40 28" className="rounded-sm">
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
  <svg width="40" height="28" viewBox="0 0 40 28" className="rounded-sm">
    <rect width="40" height="28" fill="#012169" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#fff" strokeWidth="6" />
    <path d="M0 0L40 28M40 0L0 28" stroke="#C8102E" strokeWidth="3" />
    <path d="M20 0V28M0 14H40" stroke="#fff" strokeWidth="8" />
    <path d="M20 0V28M0 14H40" stroke="#C8102E" strokeWidth="4" />
  </svg>
);

const USAFlag = () => (
  <svg width="40" height="28" viewBox="0 0 40 28" className="rounded-sm">
    <rect width="40" height="28" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26].map((y, i) =>
      i % 2 === 0 ? (
        <rect key={y} x="0" y={y} width="40" height="2" fill="#B22234" />
      ) : null
    )}
    <rect width="16" height="14" fill="#3C3B6E" />
    {[...Array(3)].map((_, r) =>
      [...Array(4)].map((_, c) => (
        <circle key={`${r}-${c}`} cx={2 + c * 5} cy={2 + r * 5} r="1" fill="#fff" />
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
  <div className={`flex items-center gap-4 p-6 rounded-t-xl ${bgColor}`}>
    {flag}
    <div>
      <h3 className="text-2xl font-bold text-white">{country}</h3>
      <p className={`text-base font-medium ${textColor}`}>{currency}</p>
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
  <div className="mt-6 first:mt-0">
    <p
      className={`text-base font-medium ${isOrange ? "text-[#F29120]" : "text-[#666666]"}`}
    >
      {label}
    </p>
    <p className="text-xl font-bold text-[#2A2A5A] mt-1">{value}</p>
  </div>
);

export default function CostComparisonSection() {
  return (
    <section className="w-full bg-white py-20 font-sans">
      <div className="max-w-[80rem] mx-auto px-6">
        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 mb-4 text-[#666666] uppercase tracking-widest text-sm font-semibold">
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
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
              <line x1="8" y1="6" x2="16" y2="6"></line>
              <circle cx="9" cy="14" r="1"></circle>
              <circle cx="15" cy="14" r="1"></circle>
              <path d="M9 18h6"></path>
            </svg>
            <span>ESTIMATED ANNUAL COSTS</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#2A2A5A] mb-6">
            Understand the Real Cost Before You Go
          </h1>

          <p className="text-xl text-[#666666] max-w-4xl leading-relaxed">
            Figures are indicative annual averages. Your AD Consult advisor will
            build a personalised budget based on your course, city, and
            lifestyle.
          </p>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Australia Card */}
          <div className="flex flex-col">
            <CardHeader
              flag={<AustraliaFlag />}
              country="Australia"
              currency="AUD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />
            <div className="bg-white mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />
              <div className="mt-6">
                <p className="text-base font-medium text-[#666666]">OSHC Insurance</p>
                <p className="text-xl font-bold text-[#2A2A5A] mt-1">$300 – $600</p>
              </div>
              <DataRow label="Work Rights" value="48 Hrs / Fortnight" isOrange />
            </div>
          </div>

          {/* UK Card */}
          <div className="flex flex-col">
            <CardHeader
              flag={<UKFlag />}
              country="UK"
              currency="AUD/Year"
              bgColor="bg-[#F29120]"
              textColor="text-[#333333]"
            />
            <div className="bg-white mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />
              <div className="mt-6">
                <p className="text-base font-medium text-[#666666]">OSHC Insurance</p>
                <p className="text-xl font-bold text-[#2A2A5A] mt-1">$300 – $600</p>
              </div>
              <DataRow label="Work Rights" value="48 Hrs / Fortnight" isOrange />
            </div>
          </div>

          {/* America Card */}
          <div className="flex flex-col">
            <CardHeader
              flag={<USAFlag />}
              country="America"
              currency="USD/Year"
              bgColor="bg-[#2A2A5A]"
              textColor="text-[#8A8A9A]"
            />
            <div className="bg-white mt-6">
              <DataRow label="Tuition" value="$18,000 – $42,000" />
              <DataRow label="Living" value="$21,000 – $28,000" />
              <div className="mt-6">
                <p className="text-base font-medium text-[#666666]">OSHC Insurance</p>
                <p className="text-xl font-bold text-[#2A2A5A] mt-1">$300 – $600</p>
              </div>
              <DataRow label="Work Rights" value="48 Hrs / Fortnight" isOrange />
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <p className="text-center text-[#666666] text-base md:text-lg mt-10">
          * All figures are indicative estimates and vary by institution, city,
          and course. Consult our advisor for a personalised breakdown.
        </p>
      </div>
    </section>
  );
}
