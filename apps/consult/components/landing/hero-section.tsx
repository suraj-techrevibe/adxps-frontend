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
  visa: "/images/landing-hero-visa.jpg",
  consultation: "/images/landing-hero-consultation.jpg",
  graduate: "/images/landing-hero-graduate.jpg",
  career: "/images/landing-hero-career.jpg",
};

export function HeroSection() {
  return (
    <section
      id="home"
      className={`${poppins.className} relative w-full overflow-hidden bg-[linear-gradient(180deg,#fed38a_0%,#fddda7_55%,#fff8ec_100%)] text-[#2b2768]`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_38%,rgba(255,240,200,0.48)_0%,rgba(255,240,200,0.16)_30%,rgba(255,240,200,0)_57%)]" />

        <svg
          className="absolute bottom-[215px] left-[27%] hidden h-[360px] w-[230px] opacity-[0.28] lg:block"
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

      <div className="relative mx-auto grid w-full max-w-[1720px] grid-cols-1 px-6 md:px-10 lg:grid-cols-[55%_45%] lg:px-[82px] xl:px-[96px]">
        <div className="relative z-10 flex flex-col pb-10 pt-10 md:pt-12 lg:pb-0 lg:pt-[52px]">
          <RevealWrapper>
            <h1 className="max-w-[650px] text-4xl font-semibold leading-[1.26] tracking-[-0.02em] sm:text-5xl md:text-[50px] lg:text-[52px] xl:text-[54px]">
              Your Trusted Partner In
              <br />
              Academic And Career
              <br />
              Success
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.3}>
            <p className="mt-[24px] max-w-[720px] text-[16px] font-normal leading-[1.75] text-[#2b2768] sm:text-[17px] lg:text-[18px]">
              From University Applications To Visas And Test Preparation, We
              <br className="hidden xl:block" />
              Provide Complete Guidance For Your Academic And Career
              <br className="hidden xl:block" />
              Journey.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.5}>
            <div className="mt-[30px] hidden h-[68px] w-full max-w-[680px] items-stretch gap-[8px] sm:flex">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="relative block h-[68px] w-[334px] shrink-0"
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
                  />
                </svg>

                <span className="absolute inset-0 flex items-center justify-center pr-[8px] text-[18px] font-normal text-[#2b2768]">
                  Book Appointment
                </span>
              </Link>

              <Link
                prefetch={false}
                href="/contact"
                className="relative block h-[68px] w-[334px] shrink-0"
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
                  />
                </svg>

                <span className="absolute inset-0 flex items-center justify-center pl-[8px] text-[18px] font-normal text-[#2b2768]">
                  Contact Us
                </span>
              </Link>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:hidden">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="flex h-[58px] items-center justify-center rounded-full border border-[#2b2768] text-[17px] font-medium text-[#2b2768]"
              >
                Book Appointment
              </Link>

              <Link
                prefetch={false}
                href="/contact"
                className="flex h-[58px] items-center justify-center rounded-full bg-[#ff9418] text-[17px] font-medium text-[#2b2768]"
              >
                Contact Us
              </Link>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.65}>
            <div className="mt-[26px] hidden h-[82px] w-full max-w-[615px] overflow-hidden rounded-[18px] bg-[#2b2768] shadow-[0_7px_20px_rgba(35,28,79,0.18)] sm:flex">
              <div className="flex w-[258px] shrink-0 items-center px-[20px]">
                <span className="mr-[8px] text-[38px] font-semibold leading-none text-[#ffad38]">
                  $150
                </span>

                <div className="leading-tight">
                  <p className="text-[11px] text-white/95 underline">
                    Consultation Fee
                  </p>

                  <p className="mt-[3px] max-w-[145px] text-[10.5px] leading-[13px] text-white/[0.9]">
                    Fully adjusted on your service fee.
                  </p>
                </div>
              </div>

              <div className="flex w-[135px] shrink-0 items-center rounded-[18px] bg-[#b98206] px-[18px]">
                <div>
                  <div className="flex items-end gap-[5px]">
                    <span className="text-[37px] font-semibold leading-none text-white">
                      6
                    </span>

                    <span className="mb-[4px] text-[10.5px] leading-none text-white">
                      Services
                    </span>
                  </div>

                  <p className="mt-[3px] text-[10.5px] font-semibold leading-[13px] text-white">
                    Under one roof
                  </p>
                </div>
              </div>

              <div className="flex flex-1 items-center gap-[12px] px-[16px]">
                <div className="h-[38px] w-px shrink-0 bg-white/20" />

                <p className="text-[10.5px] leading-[15px] text-white/95">
                  Comprehensive Academic &amp;
                  <br />
                  Career Consulting Solutions
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#2b2768] p-5 text-white sm:hidden">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-semibold text-[#ffad38]">
                  $150
                </span>

                <div>
                  <p className="text-xs underline">Consultation Fee</p>
                  <p className="mt-1 text-xs text-white/80">
                    Fully adjusted on your service fee.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-white/15 pt-4">
                <span className="text-3xl font-semibold">6</span>

                <div className="text-xs">
                  <p>Services</p>
                  <p className="font-semibold">Under one roof</p>
                </div>

                <div className="h-8 w-px bg-white/20" />

                <p className="text-xs leading-5 text-white/80">
                  Comprehensive Academic &amp; Career Consulting Solutions
                </p>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.8}>
            <div className="relative mt-[48px] w-full max-w-[880px] pb-0">
              <p className="mb-[14px] text-[14px] font-normal text-[#ff9418]">
                A Typical Study-to-PR Pathway
              </p>

              <div className="relative hidden h-[292px] w-full lg:block">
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
                      M5 118
                      C58 186 108 165 146 137
                      C218 83 274 54 336 67
                      C424 86 495 179 563 178
                      C640 177 687 84 756 88
                      C814 92 852 100 895 114
                    "
                    stroke="url(#heroPathGradient)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="absolute left-[13%] top-[4px] z-10 flex h-[82px] w-[190px] -translate-x-1/2 flex-col items-center justify-center rounded-[9px] border border-[#ff9418]/65 bg-[#fff2d8]/55 px-4 py-3 text-center">
                  <p className="text-[12px] font-medium leading-[16px] text-[#ff9418]">
                    Student Visa
                  </p>

                  <p className="mt-[5px] text-[11.5px] leading-[15px] text-[#ff9418]">
                    Enrol in a CRICOS course,
                    <br />
                    apply for subclass 500
                  </p>
                </div>

                <div className="absolute left-[13%] top-[128px] z-20 flex h-[46px] w-[46px] -translate-x-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[12px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)]">
                  500
                </div>

                <div className="absolute left-[39%] top-[164px] z-20 flex h-[86px] w-[160px] -translate-x-1/2 flex-col items-center justify-center rounded-[9px] border border-[#ff9418]/65 bg-[#ffedd1] px-3 py-3 text-center">
                  <p className="text-[12px] font-medium leading-[16px] text-[#ff9418]">
                    Temporary Graduate Visa
                  </p>

                  <p className="mt-[5px] text-[11.5px] leading-[15px] text-[#ff9418]">
                    Post-study work rights
                    <br />
                    after course completion
                  </p>
                </div>

                <div className="absolute left-[39%] top-[76px] z-20 flex h-[46px] w-[46px] -translate-x-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[12px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)]">
                  485
                </div>

                <div className="absolute left-[65%] top-[28px] z-10 flex h-[98px] w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[9px] border border-[#ff9418]/65 bg-[#fff2d8]/55 px-4 py-3 text-center">
                  <p className="text-[12px] font-medium leading-[16px] text-[#ff9418]">
                    Skilled Nominated Visa
                  </p>

                  <p className="mt-[5px] text-[11.5px] leading-[15px] text-[#ff9418]">
                    State-nominated
                    <br />
                    permanent residency
                    <br />
                    pathway
                  </p>
                </div>

                <div className="absolute left-[65%] top-[170px] z-20 flex h-[46px] w-[46px] -translate-x-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[12px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)]">
                  190
                </div>

                <div className="absolute left-[89%] top-[178px] z-10 flex h-[98px] w-[196px] -translate-x-1/2 flex-col items-center justify-center rounded-[9px] border border-[#ff9418]/65 bg-[#fff2d8]/55 px-4 py-3 text-center">
                  <p className="text-[12px] font-medium leading-[16px] text-[#ff9418]">
                    Skilled Independent Visa
                  </p>

                  <p className="mt-[5px] text-[11.5px] leading-[15px] text-[#ff9418]">
                    Points-tested permanent
                    <br />
                    residency, no nomination
                    <br />
                    needed
                  </p>
                </div>

                <div className="absolute left-[89%] top-[94px] z-20 flex h-[46px] w-[46px] -translate-x-1/2 items-center justify-center rounded-full bg-[#ff9418] text-[12px] font-medium text-[#2b2768] shadow-[0_4px_8px_rgba(80,52,8,0.25)]">
                  189
                </div>
              </div>

              <div className="grid gap-3 lg:hidden">
                <div className="rounded-xl border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Student Visa · 500
                  </p>

                  <p className="mt-1 text-sm text-[#2b2768]">
                    Enrol in a CRICOS course and apply for subclass 500.
                  </p>
                </div>

                <div className="rounded-xl border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Temporary Graduate Visa · 485
                  </p>

                  <p className="mt-1 text-sm text-[#2b2768]">
                    Post-study work rights after course completion.
                  </p>
                </div>

                <div className="rounded-xl border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Skilled Nominated Visa · 190
                  </p>

                  <p className="mt-1 text-sm text-[#2b2768]">
                    State-nominated permanent residency pathway.
                  </p>
                </div>

                <div className="rounded-xl border border-[#ff9418]/40 bg-[#fff2d8]/65 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Skilled Independent Visa · 189
                  </p>

                  <p className="mt-1 text-sm text-[#2b2768]">
                    Points-tested permanent residency with no nomination.
                  </p>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>

        <RevealWrapper
          delay={0.25}
          className="relative hidden min-h-[860px] w-full max-w-[635px] justify-self-center lg:block"
        >
          <div className="absolute left-0 top-[68px] h-[450px] w-[190px] overflow-hidden rounded-[95px] bg-[#9243a8] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.student}
              alt="Student"
              fill
              priority
              quality={100}
              sizes="190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute left-[215px] top-0 h-[375px] w-[190px] overflow-hidden rounded-[95px] bg-[#ff8a00] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.education}
              alt="Education"
              fill
              priority
              quality={100}
              sizes="190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute right-0 top-[175px] h-[375px] w-[190px] overflow-hidden rounded-[95px] bg-[#4f4639] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.visa}
              alt="Visa"
              fill
              priority
              quality={100}
              sizes="190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute left-0 top-[535px] h-[325px] w-[190px] overflow-hidden rounded-[95px] bg-[#f5edd9] shadow-[0_16px_32px_rgba(56,42,43,0.2)]">
            <Image
              src={heroImages.consultation}
              alt="Consultation"
              fill
              quality={100}
              sizes="190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute left-[215px] top-[385px] h-[425px] w-[190px] overflow-hidden rounded-[95px] bg-[#f50078] shadow-[0_16px_32px_rgba(56,42,43,0.22)]">
            <Image
              src={heroImages.graduate}
              alt="Graduate"
              fill
              quality={100}
              sizes="190px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute right-0 top-[585px] h-[275px] w-[190px] overflow-hidden rounded-[95px] bg-[#48cf97] shadow-[0_16px_32px_rgba(56,42,43,0.2)]">
            <Image
              src={heroImages.career}
              alt="Career"
              fill
              quality={100}
              sizes="190px"
              className="object-contain object-bottom"
            />
          </div>

          <div className="absolute left-[157px] top-[35px] h-[38px] w-[38px] rounded-full bg-[#9f56ba]" />
          <div className="absolute left-[5px] top-[520px] h-[27px] w-[27px] rounded-full bg-[#e6e1cd]" />
          <div className="absolute right-[12px] top-[565px] h-[29px] w-[29px] rounded-full bg-[#48d09b]" />
        </RevealWrapper>

        <RevealWrapper className="relative mx-auto w-full max-w-[480px] pb-10 lg:hidden">
          <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[44px] bg-[#9243a8] shadow-[0_16px_32px_rgba(56,42,43,0.2)]">
            <Image
              src={heroImages.student}
              alt="AD Consult academic and career guidance"
              fill
              priority
              quality={100}
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover object-center"
            />
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
