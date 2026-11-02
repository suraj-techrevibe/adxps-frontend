import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Poppins } from "next/font/google";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const heroImages = {
  student: "/images/landing-hero-student.jpg",
  education: "/images/landing-hero-education.jpg",
  visa: "/images/landing-hero-student-reading.png",
  consultation: "/images/landing-hero-consultation.jpg",
  graduate: "/images/landing-hero-graduate.jpg",
  career: "/images/landing-hero-career.jpg",
};

const heroServices = [
  {
    number: "01",
    title: "Visa Services",
    href: "/visa-services",
  },
  {
    number: "02",
    title: "Education",
    href: "/education",
  },
  {
    number: "03",
    title: "RPL Assessment",
    href: "/rpl-assessment",
  },
  {
    number: "04",
    title: "Finance Planning",
    href: "/finance-planning",
  },
  {
    number: "05",
    title: "Visa Refusal",
    href: "/visa-refusal",
  },
  {
    number: "06",
    title: "Insurance",
    href: "/health-cover",
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className={`${poppins.className} relative w-full overflow-hidden bg-[linear-gradient(180deg,#fed38a_0%,#fddda7_55%,#fff8ec_100%)] text-[#2b2768]`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_38%,rgba(255,240,200,0.48)_0%,rgba(255,240,200,0.16)_30%,rgba(255,240,200,0)_57%)]" />

        <svg
          className="absolute bottom-[215px] left-[27%] hidden h-[360px] w-[230px] opacity-[0.28] xl:block"
          viewBox="0 0 250 390"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M105 18L91 42H119L105 18ZM105 42V82M75 82H135M83 82L68 117H142L127 82M68 117L56 151H153L142 117M56 151L42 189H167L153 151M42 189L30 224H180L167 189M105 42L63 224M105 42L147 224M49 224L33 370M161 224L177 370M33 370H177"
            stroke="white"
            strokeWidth="1.2"
          />

          <path
            d="M58 118L150 188M151 118L60 188M46 190L167 223M166 190L43 223"
            stroke="white"
            strokeWidth="0.9"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-[80rem] grid-cols-1 px-4 sm:px-6 md:px-8 lg:px-10 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:gap-8 xl:px-6">
        <div className="relative z-10 flex min-w-0 flex-col pb-10 pt-7 sm:pb-12 sm:pt-10 md:pb-14 md:pt-12 lg:pt-14 xl:pb-0 xl:pt-[52px]">
          <RevealWrapper>
            <h1 className="max-w-[650px] text-[34px] font-semibold leading-[1.18] tracking-[-0.02em] sm:text-[42px] sm:leading-[1.22] md:max-w-[760px] md:text-[48px] md:leading-[1.2] lg:text-[52px] xl:max-w-[650px] xl:text-[54px] xl:leading-[1.26]">
              Your Trusted Partner In
              <br className="hidden sm:block" />
              Academic And Career
              <br className="hidden sm:block" />
              Success
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.3}>
            <p className="mt-5 max-w-[760px] text-[15px] font-normal leading-[1.7] text-[#2b2768] sm:mt-[24px] sm:text-[16px] sm:leading-[1.75] md:text-[17px] lg:text-[18px] xl:max-w-[650px] xl:text-[18px]">
              From University Applications To Visas And Test Preparation, We
              <br className="hidden xl:block" />
              Provide Complete Guidance For Your Academic And Career
              <br className="hidden xl:block" />
              Journey.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.45} className="order-1 sm:order-none">
            <div className="mt-7 xl:hidden sm:mt-8">
              <div className="relative mx-auto w-full max-w-[390px] px-2 md:hidden">
                <div className="relative flex h-[225px] items-center justify-center gap-3">
                  <div className="relative h-[175px] w-[29%] translate-y-4 overflow-hidden rounded-[999px] bg-[#9243a8] shadow-[0_12px_26px_rgba(56,42,43,0.18)]">
                    <Image
                      src={heroImages.student}
                      alt="Student"
                      fill
                      priority
                      quality={100}
                      sizes="30vw"
                      className="object-cover object-[50%_25%]"
                    />
                  </div>

                  <div className="relative h-[205px] w-[29%] -translate-y-3 overflow-hidden rounded-[999px] bg-[#ff8a00] shadow-[0_12px_26px_rgba(56,42,43,0.18)]">
                    <Image
                      src={heroImages.education}
                      alt="Education"
                      fill
                      priority
                      quality={100}
                      sizes="30vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="relative h-[175px] w-[29%] translate-y-5 overflow-hidden rounded-[999px] bg-[#4f4639] shadow-[0_12px_26px_rgba(56,42,43,0.18)]">
                    <div className="absolute -bottom-[12px] -left-[12px] -right-[22px] -top-[12px]">
                      <Image
                        src={heroImages.visa}
                        alt="Student studying"
                        fill
                        priority
                        quality={100}
                        sizes="30vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>

                  <div className="absolute right-[2%] top-[5px] h-5 w-5 rounded-full bg-[#ff9418]" />
                  <div className="absolute bottom-[7px] left-[6%] h-4 w-4 rounded-full bg-[#9f56ba]/80" />
                </div>
              </div>

              <div className="mx-auto hidden w-full max-w-[760px] grid-cols-3 gap-4 md:grid lg:gap-5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[999px] bg-[#9243a8] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <Image
                    src={heroImages.student}
                    alt="Student"
                    fill
                    priority
                    quality={100}
                    sizes="(max-width: 1279px) 28vw, 220px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[3/4] -translate-y-3 overflow-hidden rounded-[999px] bg-[#ff8a00] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <Image
                    src={heroImages.education}
                    alt="Education"
                    fill
                    priority
                    quality={100}
                    sizes="(max-width: 1279px) 28vw, 220px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[3/4] translate-y-4 overflow-hidden rounded-[999px] bg-[#4f4639] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <div className="absolute -inset-[10px]">
                    <Image
                      src={heroImages.visa}
                      alt="Student studying"
                      fill
                      priority
                      quality={100}
                      sizes="(max-width: 1279px) 28vw, 220px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                <div className="relative aspect-[3/4] -translate-y-1 overflow-hidden rounded-[999px] bg-[#f5edd9] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <Image
                    src={heroImages.consultation}
                    alt="Consultation"
                    fill
                    quality={100}
                    sizes="(max-width: 1279px) 28vw, 220px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[3/4] translate-y-3 overflow-hidden rounded-[999px] bg-[#f50078] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <Image
                    src={heroImages.graduate}
                    alt="Graduate"
                    fill
                    quality={100}
                    sizes="(max-width: 1279px) 28vw, 220px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[3/4] translate-y-7 overflow-hidden rounded-[999px] bg-[#48cf97] shadow-[0_14px_28px_rgba(56,42,43,0.17)]">
                  <Image
                    src={heroImages.career}
                    alt="Career"
                    fill
                    quality={100}
                    sizes="(max-width: 1279px) 28vw, 220px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.55} className="order-2 sm:order-none">
            <div className="mt-[30px] hidden h-[68px] w-full max-w-[650px] items-stretch gap-[8px] sm:flex">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="group relative block h-[68px] min-w-0 flex-1"
              >
                <svg
                  viewBox="0 0 334 68"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="
                      M34 1
                      H333
                      C331 17 326 31 317 42
                      C307 55 294 65 279 67
                      H34
                      C15 67 1 53 1 34
                      C1 15 15 1 34 1
                      Z
                    "
                    fill="transparent"
                    stroke="#2b2768"
                    strokeWidth="1.2"
                    className="transition-colors duration-300 group-hover:fill-[#2b2768]"
                  />
                </svg>

                <span className="absolute inset-0 flex items-center justify-center pr-[8px] text-[16px] font-normal text-[#2b2768] transition-colors duration-300 group-hover:text-white md:text-[17px] xl:text-[18px]">
                  Book Appointment
                </span>
              </Link>

              <Link
                prefetch={false}
                href="/contact"
                className="group relative block h-[68px] min-w-0 flex-1"
              >
                <svg
                  viewBox="0 0 334 68"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="
                      M0 1
                      H294
                      C316 1 333 16 333 34
                      C333 52 316 67 294 67
                      H67
                      C31 67 6 43 0 1
                      Z
                    "
                    fill="#ff9418"
                    className="transition-colors duration-300 group-hover:fill-[#e57f0c]"
                  />
                </svg>

                <span className="absolute inset-0 flex items-center justify-center pl-[8px] text-[16px] font-normal text-[#2b2768] md:text-[17px] xl:text-[18px]">
                  Contact Us
                </span>
              </Link>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:hidden">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="flex h-[54px] w-full items-center justify-center rounded-full border border-[#2b2768] px-4 text-center text-[15px] font-medium text-[#2b2768] transition-colors duration-300 hover:bg-[#2b2768] hover:text-white"
              >
                Book Appointment
              </Link>

              <Link
                prefetch={false}
                href="/contact"
                className="flex h-[54px] w-full items-center justify-center rounded-full bg-[#ff9418] px-4 text-center text-[15px] font-medium text-[#2b2768] transition-colors duration-300 hover:bg-[#e57f0c]"
              >
                Contact Us
              </Link>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.65} className="order-3 sm:order-none">
            <div className="relative mt-[26px] hidden w-full max-w-[615px] sm:block">
              <div className="flex h-[82px] w-full items-stretch rounded-[18px] bg-[#2b2768] shadow-[0_7px_20px_rgba(35,28,79,0.18)]">
                <div className="flex min-w-0 basis-[42%] items-center px-3 md:px-[20px]">
                  <span className="mr-2 shrink-0 text-[30px] font-semibold leading-none text-[#ffad38] md:text-[34px] xl:text-[38px]">
                    $150
                  </span>

                  <div className="min-w-0 leading-tight">
                    <p className="text-[10px] text-white/95 underline md:text-[11px]">
                      Consultation Fee
                    </p>

                    <p className="mt-[3px] max-w-[145px] text-[9px] leading-[12px] text-white/[0.9] md:text-[10.5px] md:leading-[13px]">
                      Fully adjusted on your service fee.
                    </p>
                  </div>
                </div>

                <div
                  tabIndex={0}
                  className="group relative z-30 flex min-w-0 basis-[22%] cursor-default items-center rounded-[18px] bg-[#b98206] px-3 outline-none transition-all duration-300 hover:bg-[#c98f05] focus-visible:ring-2 focus-visible:ring-[#ffad38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b2768] md:px-[18px]"
                >
                  <div>
                    <div className="flex items-end gap-[5px]">
                      <span className="text-[30px] font-semibold leading-none text-white transition-transform duration-300 group-hover:scale-105 md:text-[34px] xl:text-[37px]">
                        6
                      </span>

                      <span className="mb-[4px] text-[9px] leading-none text-white md:text-[10.5px]">
                        Services
                      </span>
                    </div>

                    <p className="mt-[3px] text-[9px] font-semibold leading-[12px] text-white md:text-[10.5px] md:leading-[13px]">
                      Under one roof
                    </p>
                  </div>

                  <div className="pointer-events-none absolute bottom-full left-1/2 z-[60] w-[330px] -translate-x-1/2 translate-y-2 pb-[14px] opacity-0 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 md:w-[360px]">
                    <div className="relative overflow-hidden rounded-[18px] border border-[#ffad38]/45 bg-[#2b2768]/[0.98] p-4 shadow-[0_18px_45px_rgba(27,20,78,0.35)] backdrop-blur-md">
                      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#ff9418]/10 blur-2xl" />

                      <div className="relative mb-3 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ffad38]">
                            AD Consult
                          </p>

                          <p className="mt-0.5 text-[13px] font-semibold text-white">
                            Six services. One trusted team.
                          </p>
                        </div>

                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff9418] text-[13px] font-bold text-white shadow-md">
                          6
                        </span>
                      </div>

                      <div className="relative grid grid-cols-2 gap-2">
                        {heroServices.map((service) => (
                          <Link
                            key={service.number}
                            href={service.href}
                            prefetch={false}
                            className="group/service flex min-w-0 items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.06] px-2.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffad38]/55 hover:bg-white/[0.11]"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff9418]/15 text-[9px] font-bold text-[#ffad38] transition-colors duration-200 group-hover/service:bg-[#ff9418] group-hover/service:text-white">
                              {service.number}
                            </span>

                            <span className="min-w-0 text-[10px] font-medium leading-[1.25] text-white/90 md:text-[11px]">
                              {service.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="absolute bottom-[7px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-[#ffad38]/50 bg-[#2b2768]" />
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-2 px-3 md:gap-[12px] md:px-[16px]">
                  <div className="h-[38px] w-px shrink-0 bg-white/20" />

                  <p className="min-w-0 text-[9px] leading-[13px] text-white/95 md:text-[10.5px] md:leading-[15px]">
                    Comprehensive Academic &amp;
                    <br className="hidden md:block" />
                    Career Consulting Solutions
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#2b2768] p-4 text-white shadow-[0_7px_20px_rgba(35,28,79,0.16)] sm:hidden">
              <div className="flex items-center gap-3">
                <span className="shrink-0 text-[30px] font-semibold text-[#ffad38]">
                  $150
                </span>

                <div className="min-w-0">
                  <p className="text-xs underline">Consultation Fee</p>

                  <p className="mt-1 text-xs leading-5 text-white/80">
                    Fully adjusted on your service fee.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-white/15 pt-4">
                <span className="shrink-0 text-[30px] font-semibold">6</span>

                <div className="shrink-0 text-xs">
                  <p>Services</p>
                  <p className="font-semibold">Under one roof</p>
                </div>

                <div className="h-8 w-px shrink-0 bg-white/20" />

                <p className="min-w-0 text-[10px] leading-4 text-white/80 min-[375px]:text-[11px]">
                  Comprehensive Academic &amp; Career Consulting Solutions
                </p>
              </div>
            </div>
          </RevealWrapper>

          {/* ===================================================== */}
          {/* STUDY TO PR PATHWAY */}
          {/* ===================================================== */}

          <RevealWrapper delay={0.8} className="order-4 sm:order-none">
            <div className="relative mt-9 w-full max-w-[650px] pb-0 sm:mt-[44px] md:mt-[56px] xl:mt-[48px]">
              <p className="mb-[14px] text-[13px] font-medium text-[#ff9418] sm:text-[14px]">
                A Typical Study-to-PR Pathway
              </p>

              <div className="relative hidden h-[292px] w-full xl:block">
                <svg
                  viewBox="0 0 900 230"
                  className="pointer-events-none absolute left-0 top-[58px] z-0 h-[190px] w-full"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="heroPathGradient"
                      x1="0"
                      y1="0"
                      x2="900"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#f5d9ab" />
                      <stop offset="45%" stopColor="#c99c62" />
                      <stop offset="100%" stopColor="#8e5b17" />
                    </linearGradient>
                  </defs>

                  <path
                    d="
                      M5 155
                      C45 155 80 155 117 155
                      C190 155 270 71 351 71
                      C430 71 505 176 585 176
                      C655 176 730 92 801 92
                      C840 92 870 102 895 112
                    "
                    stroke="url(#heroPathGradient)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* STUDENT VISA */}

                <div className="absolute left-[13%] top-[4px] z-10 flex h-[106px] w-[22%] max-w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[10px] border border-[#ff9418]/65 bg-[#fff2d8]/70 px-3 py-3 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_26px_rgba(80,52,8,0.16)]">
                  <p className="text-[10px] font-medium leading-[14px] text-[#ff7f0a]">
                    Student Visa
                  </p>

                  <p className="mt-[6px] text-[9px] leading-[13px] text-[#ff7f0a]">
                    Enrol in a CRICOS course,
                    <br />
                    apply for subclass 500
                  </p>
                </div>

                <div className="absolute left-[13%] top-[186px] z-20 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[11px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)] 2xl:h-[46px] 2xl:w-[46px] 2xl:text-[12px]">
                  500
                </div>

                {/* TEMPORARY GRADUATE VISA */}

                <div className="absolute left-[39%] top-[154px] z-20 flex h-[106px] w-[22%] max-w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[10px] border border-[#ff9418]/65 bg-[#fff2d8]/70 px-3 py-3 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_26px_rgba(80,52,8,0.16)]">
                  <p className="text-[10px] font-medium leading-[14px] text-[#ff7f0a]">
                    Temporary
                    <br />
                    Graduate Visa
                  </p>

                  <p className="mt-[6px] text-[9px] leading-[13px] text-[#ff7f0a]">
                    Post-study work rights
                    <br />
                    after course
                    <br />
                    completion
                  </p>
                </div>

                <div className="absolute left-[39%] top-[117px] z-20 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[11px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)] 2xl:h-[46px] 2xl:w-[46px] 2xl:text-[12px]">
                  485
                </div>

                {/* SKILLED NOMINATED VISA */}

                <div className="absolute left-[65%] top-[24px] z-10 flex h-[106px] w-[22%] max-w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[10px] border border-[#ff9418]/65 bg-[#fff2d8]/70 px-3 py-3 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_26px_rgba(80,52,8,0.16)]">
                  <p className="text-[10px] font-medium leading-[14px] text-[#ff7f0a]">
                    Skilled
                    <br />
                    Nominated Visa
                  </p>

                  <p className="mt-[6px] text-[9px] leading-[13px] text-[#ff7f0a]">
                    State-nominated
                    <br />
                    permanent residency
                    <br />
                    pathway
                  </p>
                </div>

                <div className="absolute left-[65%] top-[203px] z-20 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[11px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)] 2xl:h-[46px] 2xl:w-[46px] 2xl:text-[12px]">
                  190
                </div>

                {/* SKILLED INDEPENDENT VISA */}

                <div className="absolute left-[89%] top-[174px] z-10 flex h-[106px] w-[22%] max-w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[10px] border border-[#ff9418]/65 bg-[#fff2d8]/70 px-3 py-3 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_26px_rgba(80,52,8,0.16)]">
                  <p className="text-[10px] font-medium leading-[14px] text-[#ff7f0a]">
                    Skilled
                    <br />
                    Independent Visa
                  </p>

                  <p className="mt-[6px] text-[9px] leading-[13px] text-[#ff7f0a]">
                    Points-tested permanent
                    <br />
                    residency, no nomination
                    <br />
                    needed
                  </p>
                </div>

                <div className="absolute left-[89%] top-[134px] z-20 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[11px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)] 2xl:h-[46px] 2xl:w-[46px] 2xl:text-[12px]">
                  189
                </div>
              </div>

              {/* MOBILE / TABLET */}

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5 xl:hidden">
                <div className="rounded-[16px] border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(80,52,8,0.14)] md:p-5">
                  <p className="text-[15px] font-semibold text-[#ff9418] md:text-[16px]">
                    Student Visa · 500
                  </p>

                  <p className="mt-1.5 text-[13px] leading-5 text-[#2b2768] sm:text-sm sm:leading-6">
                    Enrol in a CRICOS course and apply for subclass 500.
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(80,52,8,0.14)] md:p-5">
                  <p className="text-[15px] font-semibold text-[#ff9418] md:text-[16px]">
                    Temporary Graduate Visa · 485
                  </p>

                  <p className="mt-1.5 text-[13px] leading-5 text-[#2b2768] sm:text-sm sm:leading-6">
                    Post-study work rights after course completion.
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(80,52,8,0.14)] md:p-5">
                  <p className="text-[15px] font-semibold text-[#ff9418] md:text-[16px]">
                    Skilled Nominated Visa · 190
                  </p>

                  <p className="mt-1.5 text-[13px] leading-5 text-[#2b2768] sm:text-sm sm:leading-6">
                    State-nominated permanent residency pathway.
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(80,52,8,0.14)] md:p-5">
                  <p className="text-[15px] font-semibold text-[#ff9418] md:text-[16px]">
                    Skilled Independent Visa · 189
                  </p>

                  <p className="mt-1.5 text-[13px] leading-5 text-[#2b2768] sm:text-sm sm:leading-6">
                    Points-tested permanent residency with no nomination.
                  </p>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>

        {/* ===================================================== */}
        {/* DESKTOP HERO IMAGES */}
        {/* ===================================================== */}

        <RevealWrapper
          delay={0.25}
          className="relative hidden aspect-[635/860] w-full max-w-[540px] justify-self-end xl:mt-[52px] xl:block 2xl:max-w-[560px]"
        >
          <div className="absolute left-0 top-[7.91%] h-[52.33%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#9243a8] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.student}
              alt="Student"
              fill
              priority
              quality={100}
              sizes="(max-width: 1536px) 14vw, 190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute left-[33.86%] top-0 h-[43.6%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#ff8a00] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.education}
              alt="Education"
              fill
              priority
              quality={100}
              sizes="(max-width: 1536px) 14vw, 190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute right-0 top-[20.35%] h-[43.6%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#4f4639] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <div className="absolute -inset-[10px]">
              <Image
                src={heroImages.visa}
                alt="Student studying"
                fill
                priority
                quality={100}
                sizes="(max-width: 1536px) 14vw, 190px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="absolute left-0 top-[62.21%] h-[37.79%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#f5edd9] shadow-[0_16px_32px_rgba(56,42,43,0.2)]">
            <Image
              src={heroImages.consultation}
              alt="Consultation"
              fill
              quality={100}
              sizes="(max-width: 1536px) 14vw, 190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute left-[33.86%] top-[44.77%] h-[49.42%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#f50078] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.graduate}
              alt="Graduate"
              fill
              quality={100}
              sizes="(max-width: 1536px) 14vw, 190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute right-0 top-[68.02%] h-[31.98%] w-[29.92%] overflow-hidden rounded-[999px] bg-[#48cf97] shadow-[0_16px_32px_rgba(56,42,43,0.2)]">
            <Image
              src={heroImages.career}
              alt="Career"
              fill
              quality={100}
              sizes="(max-width: 1536px) 14vw, 190px"
              className="object-contain object-bottom"
            />
          </div>

          <div className="absolute left-[24.72%] top-[4.07%] aspect-square w-[5.98%] rounded-full bg-[#9f56ba]" />

          <div className="absolute left-[0.79%] top-[60.47%] aspect-square w-[4.25%] rounded-full bg-[#e6e1cd]" />

          <div className="absolute right-[1.89%] top-[65.7%] aspect-square w-[4.57%] rounded-full bg-[#48d09b]" />
        </RevealWrapper>
      </div>
    </section>
  );
}