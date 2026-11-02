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
    <section className="relative z-10 -mt-[14px] w-full bg-[#fff7e9] pb-8 pt-6 sm:-mt-[18px] sm:pb-10 sm:pt-7 md:-mt-[24px] md:pb-12 md:pt-8 lg:-mt-[30px] lg:pb-[34px] xl:-mt-[42px] xl:pb-[38px] xl:pt-[30px]">
      <div className="mx-auto w-full max-w-[1720px] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-[96px]">
        <div className="mx-auto w-full text-center">
          <div className="flex items-center justify-center gap-2">
            <Image
              src="/images/insurance-overview-icon.png"
              alt=""
              width={24}
              height={24}
              className="h-[18px] w-[18px] object-contain sm:h-[20px] sm:w-[20px]"
            />

            <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#2b2768] min-[390px]:text-[12px] sm:text-[13px] md:text-[14px]">
              Overview
            </span>
          </div>

          <h2 className="font-display mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2b2768] min-[390px]:text-[30px] sm:mt-[14px] sm:text-[32px] md:text-[35px] lg:text-[37px] xl:text-[38px]">
            Deadlines are fixed and short
          </h2>

          <p className="mx-auto mt-4 max-w-[1390px] text-[14px] font-normal leading-6 text-[#747474] min-[390px]:text-[15px] sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-[19px] xl:text-[20px] xl:leading-[1.65]">
            Health insurance is an important part of studying and living in
            Australia. International students generally need Overseas Student
            Health Cover for the duration of their student visa. Other visa
            applicants may also need to consider suitable health cover depending
            on their visa type, stay period and personal circumstances.
          </p>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-[1135px] grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-10 sm:gap-5 md:mt-11 md:gap-6 lg:gap-7 xl:mt-[42px] xl:gap-[38px]">
          {insuranceOptions.map((option) => (
            <article
              key={option.title}
              className="group flex h-full min-w-0 flex-col rounded-[16px] bg-white px-3 pb-4 pt-4 shadow-[0_4px_7px_rgba(56,45,30,0.14)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(43,39,104,0.14)] min-[390px]:px-4 min-[390px]:pb-5 min-[390px]:pt-5 sm:rounded-[18px] sm:px-5 sm:pb-6 sm:pt-6 md:px-6 md:pb-7 lg:px-8 xl:min-h-[490px] xl:rounded-[18px] xl:px-[39px] xl:pb-[30px] xl:pt-[28px]"
            >
              <div className="flex flex-col items-start gap-3 sm:gap-4 xl:flex-row xl:items-start xl:justify-between xl:gap-5">
                <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center min-[390px]:h-[50px] min-[390px]:w-[50px] sm:h-[58px] sm:w-[58px] md:h-[64px] md:w-[64px] xl:h-[74px] xl:w-[74px]">
                  <Image
                    src={option.icon}
                    alt={option.iconAlt}
                    width={122}
                    height={120}
                    className="block h-full w-full object-contain"
                  />
                </div>

                <div
                  className={`flex min-h-[36px] w-full items-center justify-center rounded-full bg-[#d8d8d6] px-2.5 py-2 text-center text-[8.5px] font-medium leading-[1.25] text-[#ff8c00] min-[390px]:text-[9px] sm:min-h-[40px] sm:px-3 sm:text-[10.5px] md:text-[11px] lg:text-[12px] xl:min-h-[46px] xl:w-fit xl:px-5 xl:text-[14px] ${option.badgeClassName}`}
                >
                  {option.badge}
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <h3 className="font-display break-words text-[14px] font-semibold leading-[1.3] text-[#2b2768] min-[390px]:text-[15px] sm:text-[17px] md:text-[18px] lg:text-[19px] xl:text-[20px]">
                  {option.title}
                </h3>

                <p className="mt-2.5 break-words text-[10.5px] font-normal leading-[1.55] text-[#66666b] min-[390px]:text-[11px] sm:mt-3 sm:text-[12.5px] sm:leading-6 md:text-[13.5px] lg:text-[14.5px] xl:text-[16px] xl:leading-[1.58]">
                  {option.description}
                </p>
              </div>

              <div className="my-4 h-px w-full bg-[#2b2768]/10 sm:my-5 xl:my-6" />

              <ul className="space-y-2.5 sm:space-y-3">
                {option.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[10px] leading-[1.5] text-[#393574] min-[390px]:text-[10.5px] sm:gap-2.5 sm:text-[12px] sm:leading-5 md:text-[13px] lg:text-[14px] xl:gap-3 xl:text-[16px] xl:leading-[1.5]"
                  >
                    <div className="mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#fff1df] sm:h-[18px] sm:w-[18px] xl:h-5 xl:w-5">
                      <Check
                        className="h-2.5 w-2.5 stroke-[#ff9418] stroke-[2.5] sm:h-3 sm:w-3 xl:h-3.5 xl:w-3.5"
                      />
                    </div>

                    <span className="min-w-0 break-words">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5 sm:pt-6 xl:pt-7">
                <Link
                  prefetch={false}
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ff8c00] transition-colors duration-200 hover:text-[#dd7800] min-[390px]:text-[12px] sm:gap-2 sm:text-[14px] md:text-[15px] xl:gap-[12px] xl:text-[18px]"
                >
                  Enquiry now

                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2] transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4 xl:h-[18px] xl:w-[18px]"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}