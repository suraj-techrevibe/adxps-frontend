import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const insuranceOptions = [
  {
    title: "OSHC — Overseas Student Health Cover",
    badge: "Mandatory For Subclass 500",
    description:
      "Required for the entire duration of your student visa. Covers hospital treatment, ambulance transport (in most policies) and some out-of-hospital medical costs. Must be arranged before your visa is granted and kept current for your whole course.",
    features: [
      "Single, couple & family policies",
      "Must match visa duration",
      "Condition of visa grant",
    ],
    icon: "/images/insurance-oshc-cover-icon.png",
    iconAlt: "Overseas Student Health Cover",
    badgeClassName: "xl:w-[282px]",
  },
  {
    title: "OVHC — Overseas Visitor Health Cover",
    badge: "Recommended / Required For Some Visas",
    description:
      "Covers visitors and temporary visa holders (including subclass 485 and some 600 applicants) who aren’t eligible for Medicare. A condition of some visa subclasses and strongly advisable for the rest, given the cost of private medical treatment in Australia.",
    features: [
      "Hospital & extras options",
      "Required for subclass 485",
      "Advisable for subclass 600",
    ],
    icon: "/images/insurance-ovhc-cover-icon.png",
    iconAlt: "Overseas Visitor Health Cover",
    badgeClassName: "xl:w-[350px]",
  },
];

export default function InsuranceOverview() {
  return (
    <section className="relative z-10 -mt-[14px] w-full bg-[#fff7e9] pb-7 pt-6 sm:-mt-[18px] sm:pb-8 sm:pt-7 md:-mt-[24px] md:pb-9 md:pt-8 lg:-mt-[38px] lg:pb-[34px] lg:pt-[28px] xl:-mt-[42px] xl:pb-[38px] xl:pt-[30px]">
      <div className="mx-auto w-full max-w-[1720px] px-5 sm:px-7 md:px-10 lg:px-[82px] xl:px-[96px]">
        <div className="mx-auto w-full text-center">
          <div className="flex items-center justify-center gap-[8px]">
            <Image
              src="/images/insurance-overview-icon.png"
              alt=""
              width={24}
              height={24}
              className="h-[18px] w-[18px] object-contain sm:h-[20px] sm:w-[20px]"
            />

            <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#2b2768] sm:text-[13px] md:text-[14px]">
              Overview
            </span>
          </div>

          <h2 className="font-display mt-[14px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2b2768] sm:text-[32px] md:text-[35px] lg:text-[37px] xl:text-[38px]">
            Deadlines are fixed and short
          </h2>

          <p className="mx-auto mt-[13px] max-w-[1390px] text-[15px] font-normal leading-[1.65] text-[#747474] sm:text-[16px] md:text-[18px] lg:text-[19px] xl:text-[20px]">
            Health insurance is an important part of studying and living in
            Australia. International students generally need Overseas Student
            Health Cover for the duration of their student visa. Other visa
            applicants may also need to consider suitable health cover depending
            on their visa type, stay period and personal circumstances.
          </p>
        </div>

        <div className="mx-auto mt-9 grid w-full max-w-[1135px] grid-cols-1 gap-6 sm:mt-10 md:mt-11 md:gap-7 lg:grid-cols-2 lg:gap-[38px] xl:mt-[42px]">
          {insuranceOptions.map((option) => (
            <article
              key={option.title}
              className="group flex h-full flex-col rounded-[16px] bg-white px-5 pb-7 pt-5 shadow-[0_4px_7px_rgba(56,45,30,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_18px_38px_rgba(43,39,104,0.16)] sm:rounded-[18px] sm:px-7 sm:pb-8 sm:pt-6 md:px-8 lg:min-h-[490px] lg:px-[39px] lg:pb-[30px] lg:pt-[28px]"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
                <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center sm:h-[74px] sm:w-[74px]">
                  <Image
                    src={option.icon}
                    alt={option.iconAlt}
                    width={122}
                    height={120}
                    className="block h-full w-full object-contain"
                  />
                </div>

                <div
                  className={`flex min-h-[46px] w-fit max-w-full items-center justify-center rounded-full bg-[#d8d8d6] px-4 py-[8px] text-center text-[11px] font-medium leading-[1.25] text-[#ff8c00] sm:px-5 sm:text-[12px] md:text-[13px] xl:whitespace-nowrap xl:text-[14px] ${option.badgeClassName}`}
                >
                  {option.badge}
                </div>
              </div>

              <div className="mt-[18px] sm:mt-5">
                <h3 className="font-display text-[17px] font-semibold leading-[1.35] text-[#2b2768] sm:text-[18px] md:text-[19px] xl:text-[20px]">
                  {option.title}
                </h3>

                <p className="mt-[7px] text-[14px] font-normal leading-[1.58] text-[#66666b] sm:text-[15px] xl:text-[16px]">
                  {option.description}
                </p>
              </div>

              <ul className="mt-6 space-y-[11px] sm:mt-7">
                {option.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-[14px] text-[14px] leading-[1.5] text-[#393574] sm:text-[15px] xl:text-[16px]"
                  >
                    <Check className="mt-[1px] h-[19px] w-[19px] shrink-0 stroke-[#ff9418] stroke-[2] sm:h-[20px] sm:w-[20px]" />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-[12px] text-[16px] font-semibold text-[#ff8c00] transition-opacity duration-200 hover:opacity-75 sm:text-[17px] xl:text-[18px]"
                >
                  Enquiry now

                  <ArrowRight className="h-[17px] w-[17px] stroke-[2] transition-transform duration-300 group-hover:translate-x-1 sm:h-[18px] sm:w-[18px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}