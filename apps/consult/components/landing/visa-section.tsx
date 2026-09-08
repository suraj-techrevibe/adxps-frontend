"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GraduationCapIcon,
  LandmarkIcon,
  LanguagesIcon,
  PlaneIcon,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { visas } from "@/constants/visas";

const visaCardImages: Record<string, string> = {
  "Student Visa": "/images/visa-pathway-student.png",

  "Temporary Graduate Visa":
    "/images/visa-pathway-temporary-graduate.png",

  "Permanent Residency Visa":
    "/images/visa-services-hero-bg.png",

  "Partner Visa":
    "/images/visa-pathway-partner.png",

  "Visitor Visa":
    "/images/visa-pathway-visitor.png",

  "Skilled Regional Visa":
    "/images/visa-pathway-skilled-independent.png",

  "Skilled Nominated Visa":
    "/images/visa-pathway-skilled-nominated.png",
};

const defaultVisaCardImage =
  "/images/visa-pathway-student.png";

const featureImage =
  "/images/landing-visa-glance-figma.jpg";

export function VisaSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gap, setGap] = useState(42);

  useEffect(() => {
    const element = carouselRef.current;

    if (!element) {
      return;
    }

    const updateCarousel = () => {
      const width = element.clientWidth;

      setCarouselWidth(width);

      if (width < 640) {
        setVisibleCards(1);
        setGap(16);
      } else if (width < 1024) {
        setVisibleCards(2);
        setGap(24);
      } else {
        setVisibleCards(3);
        setGap(42);
      }
    };

    updateCarousel();

    const observer = new ResizeObserver(updateCarousel);

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const maxIndex = Math.max(
    visas.length - visibleCards,
    0
  );

  useEffect(() => {
    setCurrentIndex((index) =>
      Math.min(index, maxIndex)
    );
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((index) =>
        index >= maxIndex ? 0 : index + 1
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const cardWidth = useMemo(() => {
    if (!carouselWidth) {
      return 0;
    }

    return (
      (carouselWidth -
        gap * (visibleCards - 1)) /
      visibleCards
    );
  }, [carouselWidth, visibleCards, gap]);

  const carouselOffset =
    currentIndex * (cardWidth + gap);

  const goPrevious = () => {
    setCurrentIndex((index) =>
      index <= 0 ? maxIndex : index - 1
    );
  };

  const goNext = () => {
    setCurrentIndex((index) =>
      index >= maxIndex ? 0 : index + 1
    );
  };

  return (
    <section
      id="visas"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      <div className="relative z-30 mx-auto w-full max-w-[1800px] px-4 pt-12 sm:px-6 sm:pt-16 md:px-10 md:pt-[82px] lg:px-12 xl:px-[110px] xl:pt-[95px]">
        <div className="relative mx-auto w-full max-w-[1580px] lg:min-h-[650px]">
          <RevealWrapper>
            <div className="relative ml-auto w-full rounded-[28px] bg-[#ffe4c2] px-5 pb-8 pt-8 sm:rounded-[34px] sm:px-7 sm:pt-10 md:rounded-[42px] md:px-10 lg:min-h-[605px] lg:w-[71%] lg:px-0 lg:pb-[34px] lg:pt-0">
              <div className="w-full lg:pl-[355px] lg:pr-[50px] lg:pt-[110px] xl:pl-[390px] xl:pr-[80px] xl:pt-[128px]">
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#2b2768] sm:text-[14px] sm:tracking-[0.22em] md:text-[16px]">
                  Visa Types At A Glance
                </p>

                <h2 className="mt-4 max-w-[640px] text-[32px] font-bold leading-[1.1] tracking-[-0.7px] text-[#2b2768] sm:mt-[18px] sm:text-[40px] md:text-[48px] lg:text-[52px] xl:text-[58px]">
                  Get our best offers quickly
                </h2>

                <p className="mt-4 max-w-[690px] text-[15px] leading-[1.6] text-[#74716d] sm:mt-[20px] sm:text-[17px] md:mt-[22px] md:text-[19px] lg:text-[21px] xl:text-[23px]">
                  Explore visa options with professional guidance from our
                  experienced consultants. We help you understand the
                  requirements, prepare your documents and choose the pathway
                  that best suits your goals.
                </p>

                <Link
                  prefetch={false}
                  href="/contact"
                  className="relative z-40 mt-6 flex h-[56px] w-full max-w-[320px] items-center justify-center rounded-[14px] bg-[#ff9418] px-6 text-[17px] font-medium text-white transition-colors duration-300 hover:bg-[#eb8508] sm:h-[62px] sm:text-[19px] md:h-[66px] md:text-[21px] xl:text-[23px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper
            delay={0.15}
            className="relative z-40 mx-auto -mt-3 w-full max-w-[620px] sm:-mt-5 lg:absolute lg:left-0 lg:top-[70px] lg:mt-0 lg:w-[47%] lg:max-w-[720px]"
          >
            <div className="relative aspect-[1/1.07] overflow-hidden border-[8px] border-[#34306d] bg-[#d9d9d9] shadow-[0_10px_18px_rgba(0,0,0,0.12)] sm:border-[12px] md:border-[14px] lg:border-[16px] xl:border-[17px]">
              <Image
                src={featureImage}
                alt="Graduation cap on a globe representing international education"
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 90vw, 720px"
                className="object-cover"
                style={{
                  objectPosition: "50% 50%",
                }}
              />

              <div className="absolute left-[3%] top-[6%] z-20 flex min-h-[42px] items-center gap-1.5 rounded-[7px] bg-white px-2 py-1.5 shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:left-[4%] sm:top-[8%] sm:min-h-[50px] sm:gap-2 sm:px-3 sm:py-2 md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <GraduationCapIcon className="h-[14px] w-[14px] shrink-0 text-[#27235f] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[8px] font-medium leading-[10px] text-[#292929] sm:text-[10px] sm:leading-[12px] md:text-[12px] md:leading-[14px]">
                  Education
                  <br />
                  Counselling
                </span>
              </div>

              <div className="absolute right-[2%] top-[20%] z-20 flex min-h-[42px] items-center gap-1.5 rounded-[7px] bg-white px-2 py-1.5 shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:right-[3%] sm:top-[22%] sm:min-h-[50px] sm:gap-2 sm:px-3 sm:py-2 md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <LandmarkIcon className="h-[14px] w-[14px] shrink-0 text-[#27235f] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[8px] font-medium leading-[10px] text-[#292929] sm:text-[10px] sm:leading-[12px] md:text-[12px] md:leading-[14px]">
                  College
                  <br />
                  Admissions
                </span>
              </div>

              <div className="absolute left-[2%] top-[57%] z-20 flex min-h-[42px] items-center gap-1.5 rounded-[7px] bg-white px-2 py-1.5 shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:min-h-[50px] sm:gap-2 sm:px-3 sm:py-2 md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <LanguagesIcon className="h-[14px] w-[14px] shrink-0 text-[#ff9418] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[8px] font-medium leading-[10px] text-[#292929] sm:text-[10px] sm:leading-[12px] md:text-[12px] md:leading-[14px]">
                  PTE
                  <br />
                  Preparation
                </span>
              </div>

              <div className="absolute bottom-[5%] right-[5%] z-20 flex min-h-[42px] items-center gap-1.5 rounded-[7px] bg-white px-2 py-1.5 shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:bottom-[6%] sm:right-[7%] sm:min-h-[50px] sm:gap-2 sm:px-3 sm:py-2 md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <PlaneIcon className="h-[14px] w-[14px] shrink-0 text-[#37a7d7] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[8px] font-medium leading-[10px] text-[#292929] sm:text-[10px] sm:leading-[12px] md:text-[12px] md:leading-[14px]">
                  Migration
                  <br />
                  Counselling
                </span>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>

      <div className="relative z-10 bg-[#17115e] pb-20 pt-[150px] sm:pb-24 sm:pt-[190px] md:pb-[105px] md:pt-[215px] lg:pb-[115px] lg:pt-[230px] xl:pt-[240px]">
        <svg
          className="pointer-events-none absolute left-0 top-0 h-[110px] w-full sm:h-[135px] md:h-[160px] xl:h-[170px]"
          viewBox="0 0 1800 170"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="
              M0 0
              H1800
              V62

              C1670 42
               1570 35
               1465 49

              C1365 62
               1305 82
               1215 77

              C1085 69
               998 40
               840 37

              C680 34
               555 54
               415 53

              C260 52
               128 66
               0 108

              Z
            "
            fill="#fff7e9"
          />
        </svg>

        <div className="relative z-20 mx-auto w-full max-w-[1660px] px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[70px]">
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              ref={carouselRef}
              className="w-full overflow-hidden"
            >
              <div
                className="flex items-stretch transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  gap: `${gap}px`,
                  transform: `translate3d(-${carouselOffset}px, 0, 0)`,
                }}
              >
                {visas.map((option) => {
                  const Icon = option.icon;

                  const imageUrl =
                    visaCardImages[option.title] ??
                    defaultVisaCardImage;

                  return (
                    <div
                      key={option.id}
                      className="shrink-0"
                      style={{
                        width:
                          cardWidth > 0
                            ? `${cardWidth}px`
                            : undefined,
                      }}
                    >
                      <Link
                        prefetch={false}
                        href={option.href}
                        className="group mx-auto block h-full w-full"
                      >
                        <article className="relative flex h-full min-h-[490px] w-full flex-col sm:min-h-[540px] lg:min-h-[585px]">
                          <div className="relative aspect-[1.34/1] overflow-hidden rounded-[20px] bg-[#ececec] sm:rounded-[24px] lg:rounded-[27px]">
                            <Image
                              src={imageUrl}
                              alt={option.title}
                              fill
                              quality={100}
                              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
                            />
                          </div>

                          <div className="relative z-10 mx-3 -mt-[58px] flex min-h-[300px] flex-1 flex-col items-center rounded-[20px] bg-white px-4 pb-6 pt-7 text-center sm:mx-5 sm:-mt-[72px] sm:min-h-[330px] sm:rounded-[24px] sm:px-5 sm:pb-7 sm:pt-8 md:mx-6 lg:mx-[32px] lg:-mt-[92px] lg:min-h-[370px] lg:rounded-[27px] lg:px-[32px] lg:pb-[30px] lg:pt-[37px]">
                            <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[13px] bg-[#fff0db] text-[#2b2768] sm:h-[52px] sm:w-[52px] sm:rounded-[15px] lg:h-[57px] lg:w-[57px] lg:rounded-[16px]">
                              <Icon className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px] lg:h-[23px] lg:w-[23px]" />
                            </div>

                            <h3 className="mt-4 min-h-[44px] text-[18px] font-semibold leading-[1.2] text-[#2b2768] sm:mt-5 sm:text-[20px] lg:mt-[25px] lg:min-h-[55px] lg:text-[22px] xl:text-[24px]">
                              {option.title}
                            </h3>

                            <p className="mt-3 line-clamp-3 max-w-[330px] text-[14px] leading-[1.55] text-[#74716d] sm:mt-4 sm:text-[15px] lg:mt-[20px] lg:text-[16px] xl:text-[18px]">
                              {option.description}
                            </p>

                            <div className="mt-auto pt-5 lg:pt-[26px]">
                              <span className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] border border-[#ff9418] text-[#ff9418] transition-all duration-300 group-hover:bg-[#ff9418] group-hover:text-white lg:h-[55px] lg:w-[55px] lg:rounded-[16px]">
                                <ArrowUpRightIcon className="h-[18px] w-[18px] lg:h-[21px] lg:w-[21px]" />
                              </span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {maxIndex > 0 && (
              <>
                <button
                  type="button"
                  aria-label="Previous visa"
                  onClick={goPrevious}
                  className="absolute left-[-18px] top-[31%] z-30 hidden h-[48px] w-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2b2768] shadow-[0_5px_16px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:scale-105 xl:flex"
                >
                  <ArrowLeftIcon className="h-[21px] w-[21px]" />
                </button>

                <button
                  type="button"
                  aria-label="Next visa"
                  onClick={goNext}
                  className="absolute right-[-18px] top-[31%] z-30 hidden h-[48px] w-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2b2768] shadow-[0_5px_16px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:scale-105 xl:flex"
                >
                  <ArrowRightIcon className="h-[21px] w-[21px]" />
                </button>
              </>
            )}

            {maxIndex > 0 && (
              <div className="mt-8 flex justify-center gap-[10px] sm:mt-10 lg:mt-[42px]">
                {Array.from({
                  length: maxIndex + 1,
                }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show visa group ${index + 1}`}
                    onClick={() =>
                      setCurrentIndex(index)
                    }
                    className={`h-[8px] rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-[34px] bg-[#ff9418]"
                        : "w-[8px] bg-white/45"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}