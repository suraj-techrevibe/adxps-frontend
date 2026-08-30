import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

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
      className="relative w-full overflow-hidden bg-[#211b63] text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-[#5750c9]/30 blur-[120px]" />

        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-[#8e7cf3]/25 blur-[120px]" />

        <svg
          className="absolute bottom-36 left-[24%] hidden h-[330px] w-[330px] opacity-[0.12] lg:block"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 260L115 40L190 260M75 160H155M60 205H175M100 82L205 255"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-[96rem] grid-cols-1 gap-12 px-6 pb-16 pt-12 md:px-10 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-20 lg:pt-6 xl:px-14">
        <div className="relative z-10 flex flex-col justify-center">
          <RevealWrapper>
            <h1 className="max-w-[780px] text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[58px] xl:text-[64px]">
              Your Trusted Partner In Academic And Career Success
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.3}>
            <p className="mt-7 max-w-[760px] text-base leading-8 text-white/90 sm:text-lg md:text-xl">
              From University Applications To Visas And Test Preparation, We
              Provide Complete Guidance For Your Academic And Career Journey.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.5}>
            <div className="mt-9 flex w-full max-w-[650px] flex-col sm:flex-row">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="w-full sm:w-1/2"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="h-[64px] w-full rounded-none rounded-bl-[38px] rounded-tl-[38px] rounded-tr-[38px] border border-white bg-transparent px-7 text-lg font-medium text-white hover:bg-white hover:text-[#211b63] sm:text-xl"
                >
                  Book Appointment
                </Button>
              </Link>

              <Link
                prefetch={false}
                href="/contact"
                className="mt-3 w-full sm:mt-0 sm:w-1/2"
              >
                <Button
                  size="lg"
                  className="h-[64px] w-full rounded-none rounded-br-[38px] rounded-tl-[38px] rounded-tr-[38px] border-0 bg-[#ff9418] px-7 text-lg font-medium text-white hover:bg-[#eb8508] sm:text-xl"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.65}>
            <div className="mt-8 flex max-w-[620px] flex-col overflow-hidden rounded-2xl bg-[#181451]/70 shadow-lg backdrop-blur-sm sm:flex-row">
              <div className="flex items-center gap-2 px-5 py-4 sm:min-w-[235px]">
                <span className="text-3xl font-bold text-[#ffad38]">
                  $150
                </span>

                <div className="leading-tight">
                  <p className="text-xs text-white/80 underline">
                    Consultation Fee
                  </p>

                  <p className="mt-1 text-xs text-white/80">
                    Fully adjusted on your service fee.
                  </p>
                </div>
              </div>

              <div className="hidden w-px self-stretch bg-white/20 sm:block" />

              <div className="flex items-center gap-3 bg-gradient-to-r from-[#c38200]/80 to-transparent px-5 py-4">
                <div>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold">6</span>

                    <span className="mb-1 text-xs text-white/90">
                      Services
                    </span>
                  </div>

                  <p className="text-xs font-semibold">
                    Under one roof
                  </p>
                </div>

                <div className="h-9 w-px bg-white/20" />

                <p className="max-w-[210px] text-xs leading-5 text-white/90">
                  Comprehensive Academic &amp; Career Consulting Solutions
                </p>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={0.8}>
            <div className="relative mt-24 w-full max-w-[900px] pb-4">
              <p className="mb-5 text-sm font-semibold text-[#ff9418] sm:text-base">
                A Typical Study-to-PR Pathway
              </p>

              <div className="relative hidden h-[325px] w-full lg:block">
                <svg
                  viewBox="0 0 860 220"
                  className="pointer-events-none absolute left-0 top-[65px] h-[205px] w-full"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="
                      M10 105
                      C65 170 105 150 145 125
                      C220 78 270 55 325 66
                      C410 83 485 172 550 170
                      C625 168 670 82 735 84
                      C785 85 820 96 850 108
                    "
                    stroke="#e8c67b"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="absolute left-[14%] top-[10px] z-10 flex h-[118px] w-[190px] -translate-x-1/2 flex-col items-center justify-center rounded-[12px] border border-white/70 bg-white/10 px-3 py-3 text-center backdrop-blur-sm">
                  <p className="text-[14px] font-semibold leading-[18px] text-[#ff9418]">
                    Student Visa
                  </p>

                  <p className="mt-2 text-[12px] leading-[17px] text-white/85">
                    Enrol in a CRICOS course,
                    <br />
                    apply for subclass 500
                  </p>
                </div>

                <div className="absolute left-[14%] top-[154px] z-20 flex h-[48px] w-[48px] -translate-x-1/2 items-center justify-center rounded-full bg-[#fff7e8] text-[13px] font-semibold text-[#211b63] shadow-[0_5px_12px_rgba(0,0,0,0.25)]">
                  500
                </div>

                <div className="absolute left-[38%] top-[190px] z-10 flex h-[118px] w-[190px] -translate-x-1/2 flex-col items-center justify-center rounded-[12px] border border-white/70 bg-white/10 px-3 py-3 text-center backdrop-blur-sm">
                  <p className="text-[14px] font-semibold leading-[18px] text-[#ff9418]">
                    Temporary Graduate Visa
                  </p>

                  <p className="mt-2 text-[12px] leading-[17px] text-white/85">
                    Post-study work rights
                    <br />
                    after course completion
                  </p>
                </div>

                <div className="absolute left-[38%] top-[91px] z-20 flex h-[48px] w-[48px] -translate-x-1/2 items-center justify-center rounded-full bg-[#fff7e8] text-[13px] font-semibold text-[#211b63] shadow-[0_5px_12px_rgba(0,0,0,0.25)]">
                  485
                </div>

                <div className="absolute left-[64%] top-[10px] z-10 flex h-[118px] w-[190px] -translate-x-1/2 flex-col items-center justify-center rounded-[12px] border border-white/70 bg-white/10 px-3 py-3 text-center backdrop-blur-sm">
                  <p className="text-[14px] font-semibold leading-[18px] text-[#ff9418]">
                    Skilled Nominated Visa
                  </p>

                  <p className="mt-2 text-[12px] leading-[17px] text-white/85">
                    State-nominated
                    <br />
                    permanent residency
                    <br />
                    pathway
                  </p>
                </div>

                <div className="absolute left-[64%] top-[196px] z-20 flex h-[48px] w-[48px] -translate-x-1/2 items-center justify-center rounded-full bg-[#fff7e8] text-[13px] font-semibold text-[#211b63] shadow-[0_5px_12px_rgba(0,0,0,0.25)]">
                  190
                </div>

                <div className="absolute left-[88%] top-[190px] z-10 flex h-[118px] w-[190px] -translate-x-1/2 flex-col items-center justify-center rounded-[12px] border border-white/70 bg-white/10 px-3 py-3 text-center backdrop-blur-sm">
                  <p className="text-[14px] font-semibold leading-[18px] text-[#ff9418]">
                    Skilled Independent Visa
                  </p>

                  <p className="mt-2 text-[12px] leading-[17px] text-white/85">
                    Points-tested permanent
                    <br />
                    residency, no nomination
                    <br />
                    needed
                  </p>
                </div>

                <div className="absolute left-[86%] top-[110px] z-20 flex h-[48px] w-[48px] -translate-x-1/2 items-center justify-center rounded-full bg-[#fff7e8] text-[13px] font-semibold text-[#211b63] shadow-[0_5px_12px_rgba(0,0,0,0.25)]">
                  189
                </div>
              </div>

              <div className="grid gap-3 lg:hidden">
                <div className="rounded-xl border border-white/20 bg-white/10 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Student Visa · 500
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    Enrol in a CRICOS course and apply for subclass 500.
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Temporary Graduate Visa · 485
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    Post-study work rights after course completion.
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Skilled Nominated Visa · 190
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    State-nominated permanent residency pathway.
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 p-4">
                  <p className="font-semibold text-[#ff9418]">
                    Skilled Independent Visa · 189
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    Points-tested permanent residency with no nomination.
                  </p>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>

        {/* DESKTOP IMAGE COMPOSITION */}
        <RevealWrapper
          delay={0.25}
          className="relative mx-auto hidden min-h-[760px] w-full max-w-[620px] lg:block"
        >
          {/* TOP LEFT — STUDENT */}
          <div className="absolute left-0 top-[70px] h-[370px] w-[180px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#8b42a7] shadow-2xl">
            <Image
              src={heroImages.student}
              alt="University student"
              fill
              priority
              quality={100}
              sizes="180px"
              className="object-cover"
              style={{
                objectPosition: "50% 42%",
              }}
            />
          </div>

          {/* TOP MIDDLE — EDUCATION */}
          <div className="absolute left-[215px] top-0 h-[365px] w-[180px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#ff8a00] shadow-2xl">
            <Image
              src={heroImages.education}
              alt="University students studying together"
              fill
              priority
              quality={100}
              sizes="180px"
              className="object-cover"
              style={{
                objectPosition: "48% 50%",
              }}
            />
          </div>

          {/* TOP RIGHT — VISA */}
          <div className="absolute right-0 top-[145px] h-[345px] w-[175px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#50483a] shadow-2xl">
            <Image
              src={heroImages.visa}
              alt="International traveller holding a passport"
              fill
              priority
              quality={100}
              sizes="175px"
              className="object-cover"
              style={{
                objectPosition: "26% 50%",
              }}
            />
          </div>

          {/* BOTTOM LEFT — CONSULTATION */}
          <div className="absolute left-0 top-[480px] h-[330px] w-[180px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#f5f0df] shadow-2xl">
            <Image
              src={heroImages.consultation}
              alt="Professional consultation"
              fill
              quality={100}
              sizes="180px"
              className="object-cover"
              style={{
                objectPosition: "52% 45%",
              }}
            />
          </div>

          {/* BOTTOM MIDDLE — GRADUATE */}
          <div className="absolute left-[215px] top-[405px] h-[370px] w-[180px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#f40078] shadow-2xl">
            <Image
              src={heroImages.graduate}
              alt="University graduate"
              fill
              quality={100}
              sizes="180px"
              className="object-cover"
              style={{
                objectPosition: "50% 28%",
              }}
            />
          </div>

          {/* BOTTOM RIGHT — CAREER */}
          <div className="absolute right-0 top-[525px] h-[300px] w-[175px] overflow-hidden rounded-b-[95px] rounded-t-[95px] bg-[#42c894] shadow-2xl">
            <Image
              src={heroImages.career}
              alt="Young professional building her career"
              fill
              quality={100}
              sizes="175px"
              className="object-cover"
              style={{
                objectPosition: "50% 40%",
              }}
            />
          </div>

          <div className="absolute left-[150px] top-[35px] h-10 w-10 rounded-full bg-[#9f56ba]" />

          <div className="absolute left-[10px] top-[450px] h-7 w-7 rounded-full bg-[#efe9d3]" />

          <div className="absolute right-4 top-[500px] h-8 w-8 rounded-full bg-[#4ad19c]" />
        </RevealWrapper>

        {/* MOBILE HERO IMAGE */}
        <RevealWrapper className="relative mx-auto w-full max-w-[500px] lg:hidden">
          <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-[#8b42a7] via-[#ff9418] to-[#5b28e8]">
            <Image
              src={heroImages.student}
              alt="AD Consult academic and career guidance"
              fill
              priority
              quality={100}
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover"
              style={{
                objectPosition: "50% 38%",
              }}
            />
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}