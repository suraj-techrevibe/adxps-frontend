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

  const touchStartXRef = useRef<number | null>(null);
  const touchCurrentXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);
  const swipeResetTimerRef = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const gap =
    carouselWidth < 640
      ? 16
      : carouselWidth < 1280
        ? 24
        : 42;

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
      } else if (width < 1280) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCarousel();

    const observer = new ResizeObserver(updateCarousel);

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const maxIndex = Math.max(
    visas.length - visibleCards,
    0,
  );

  useEffect(() => {
    setCurrentIndex((index) =>
      Math.min(index, maxIndex),
    );
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((index) =>
        index >= maxIndex ? 0 : index + 1,
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  useEffect(() => {
    return () => {
      if (swipeResetTimerRef.current !== null) {
        window.clearTimeout(
          swipeResetTimerRef.current,
        );
      }
    };
  }, []);

  const cardWidth = useMemo(() => {
    if (!carouselWidth) {
      return 0;
    }

    return (
      (carouselWidth -
        gap * (visibleCards - 1)) /
      visibleCards
    );
  }, [carouselWidth, visibleCards]);

  const carouselOffset =
    currentIndex * (cardWidth + gap);

  const goPrevious = () => {
    setCurrentIndex((index) =>
      index <= 0 ? maxIndex : index - 1,
    );
  };

  const goNext = () => {
    setCurrentIndex((index) =>
      index >= maxIndex ? 0 : index + 1,
    );
  };

  const resetTouch = () => {
    touchStartXRef.current = null;
    touchCurrentXRef.current = null;

    setDragOffset(0);
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    if (event.touches.length !== 1) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    touchStartXRef.current = touch.clientX;
    touchCurrentXRef.current = touch.clientX;

    didSwipeRef.current = false;

    setDragOffset(0);
    setIsDragging(true);
    setIsPaused(true);
  };

  const handleTouchMove = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    if (
      touchStartXRef.current === null ||
      event.touches.length !== 1
    ) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    touchCurrentXRef.current = touch.clientX;

    const rawDelta =
      touch.clientX -
      touchStartXRef.current;

    const maximumDrag =
      cardWidth > 0
        ? Math.max(cardWidth * 0.7, 120)
        : 180;

    const limitedDelta = Math.max(
      -maximumDrag,
      Math.min(maximumDrag, rawDelta),
    );

    setDragOffset(limitedDelta);

    if (Math.abs(rawDelta) > 8) {
      didSwipeRef.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (
      touchStartXRef.current === null ||
      touchCurrentXRef.current === null
    ) {
      resetTouch();
      return;
    }

    const distance =
      touchCurrentXRef.current -
      touchStartXRef.current;

    const swipeThreshold = Math.min(
      Math.max(cardWidth * 0.14, 45),
      75,
    );

    if (Math.abs(distance) >= swipeThreshold) {
      didSwipeRef.current = true;

      if (distance < 0) {
        goNext();
      } else {
        goPrevious();
      }

      if (
        swipeResetTimerRef.current !== null
      ) {
        window.clearTimeout(
          swipeResetTimerRef.current,
        );
      }

      swipeResetTimerRef.current =
        window.setTimeout(() => {
          didSwipeRef.current = false;
        }, 350);
    } else {
      didSwipeRef.current = false;
    }

    resetTouch();
  };

  const handleTouchCancel = () => {
    didSwipeRef.current = false;
    resetTouch();
  };

  return (
    <section
      id="visas"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      <div className="relative z-30 mx-auto w-full max-w-[1800px] px-4 pt-14 sm:px-6 sm:pt-16 md:px-8 md:pt-20 lg:px-10 xl:px-[110px] xl:pt-[95px]">
        <div className="relative mx-auto w-full max-w-[1580px] xl:min-h-[650px]">
          <RevealWrapper>
            <div className="relative ml-auto w-full rounded-[28px] bg-[#ffe4c2] px-5 pb-8 pt-8 sm:rounded-[34px] sm:px-7 sm:pb-10 sm:pt-10 md:px-10 md:pb-12 md:pt-12 xl:min-h-[605px] xl:w-[71%] xl:rounded-[42px] xl:px-0 xl:pb-[34px] xl:pt-0">
              <div className="w-full xl:pl-[390px] xl:pr-[80px] xl:pt-[128px]">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#2b2768] min-[390px]:text-[12px] sm:text-[13px] sm:tracking-[0.2em] md:text-[14px] xl:text-[16px] xl:tracking-[0.22em]">
                  Visa Types At A Glance
                </p>

                <h2 className="mt-4 max-w-[640px] text-[31px] font-bold leading-[1.08] tracking-[-0.7px] text-[#2b2768] min-[390px]:text-[34px] sm:text-[40px] md:text-[46px] lg:text-[50px] xl:mt-[18px] xl:text-[58px] xl:tracking-[-1px]">
                  Get our best offers quickly
                </h2>

                <p className="mt-4 max-w-[690px] text-[14px] leading-[1.65] text-[#74716d] min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] md:text-[17px] md:leading-[1.65] lg:text-[18px] xl:mt-[22px] xl:text-[23px] xl:leading-[1.5]">
                  Explore visa options with professional
                  guidance from our experienced
                  consultants. We help you understand the
                  requirements, prepare your documents and
                  choose the pathway that best suits your
                  goals.
                </p>

                <Link
                  prefetch={false}
                  href="/contact"
                  className="relative z-40 mt-6 inline-flex h-[52px] w-full max-w-[260px] items-center justify-center rounded-[13px] bg-[#ff9418] px-6 text-[16px] font-medium text-white shadow-[0_8px_18px_rgba(255,148,24,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb8508] sm:h-[56px] sm:max-w-[285px] sm:text-[18px] md:h-[60px] md:max-w-[300px] md:text-[20px] xl:mt-[24px] xl:h-[66px] xl:min-w-[320px] xl:max-w-none xl:px-10 xl:text-[23px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper
            delay={0.15}
            className="relative z-40 mx-auto -mt-5 w-[calc(100%-24px)] max-w-[600px] sm:-mt-7 sm:w-[90%] md:-mt-8 md:w-[78%] lg:w-[68%] xl:absolute xl:left-0 xl:top-[70px] xl:mt-0 xl:w-[47%] xl:max-w-[720px]"
          >
            <div className="relative aspect-[1/1.07] overflow-hidden border-[9px] border-[#34306d] bg-[#d9d9d9] shadow-[0_12px_28px_rgba(0,0,0,0.13)] sm:border-[12px] md:border-[14px] xl:border-[17px]">
              <Image
                src={featureImage}
                alt="Graduation cap on a globe representing international education"
                fill
                priority
                quality={100}
                sizes="(max-width: 640px) 92vw, (max-width: 1279px) 72vw, 720px"
                className="object-cover"
                style={{
                  objectPosition: "50% 50%",
                }}
              />

              <div className="absolute left-[3%] top-[6%] z-20 flex min-h-[42px] items-center gap-[6px] rounded-[7px] bg-white px-[8px] py-[6px] shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:left-[4%] sm:top-[8%] sm:min-h-[50px] sm:gap-[8px] sm:rounded-[8px] sm:px-[11px] sm:py-[8px] md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <GraduationCapIcon className="h-[14px] w-[14px] shrink-0 text-[#27235f] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  Education
                  <br />
                  Counselling
                </span>
              </div>

              <div className="absolute right-[2%] top-[20%] z-20 flex min-h-[42px] items-center gap-[6px] rounded-[7px] bg-white px-[8px] py-[6px] shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:right-[3%] sm:top-[22%] sm:min-h-[50px] sm:gap-[8px] sm:rounded-[8px] sm:px-[11px] sm:py-[8px] md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <LandmarkIcon className="h-[14px] w-[14px] shrink-0 text-[#27235f] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  College
                  <br />
                  Admissions
                </span>
              </div>

              <div className="absolute left-[2%] top-[57%] z-20 flex min-h-[42px] items-center gap-[6px] rounded-[7px] bg-white px-[8px] py-[6px] shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:min-h-[50px] sm:gap-[8px] sm:rounded-[8px] sm:px-[11px] sm:py-[8px] md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <LanguagesIcon className="h-[14px] w-[14px] shrink-0 text-[#ff9418] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  PTE
                  <br />
                  Preparation
                </span>
              </div>

              <div className="absolute bottom-[5%] right-[5%] z-20 flex min-h-[42px] items-center gap-[6px] rounded-[7px] bg-white px-[8px] py-[6px] shadow-[0_5px_14px_rgba(0,0,0,0.12)] sm:bottom-[6%] sm:right-[7%] sm:min-h-[50px] sm:gap-[8px] sm:rounded-[8px] sm:px-[11px] sm:py-[8px] md:min-h-[56px] md:gap-[10px] md:rounded-[9px] md:px-[14px] md:py-[9px]">
                <PlaneIcon className="h-[14px] w-[14px] shrink-0 text-[#37a7d7] sm:h-[16px] sm:w-[16px] md:h-[18px] md:w-[18px]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  Migration
                  <br />
                  Counselling
                </span>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>

      <div className="relative z-10 mt-8 bg-[#17115e] pb-16 pt-[145px] sm:mt-10 sm:pb-20 sm:pt-[165px] md:mt-12 md:pb-24 md:pt-[180px] xl:mt-0 xl:pb-[115px] xl:pt-[240px]">
        <svg
          className="pointer-events-none absolute left-0 top-0 h-[125px] w-full sm:h-[140px] md:h-[150px] xl:h-[170px]"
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

        <div className="relative z-20 mx-auto w-full max-w-[1660px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-[70px]">
          <div
            className="relative"
            onMouseEnter={() =>
              setIsPaused(true)
            }
            onMouseLeave={() =>
              setIsPaused(false)
            }
          >
            <div
              ref={carouselRef}
              className="w-full touch-pan-y select-none overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
            >
              <div
                className={`flex items-stretch ${
                  isDragging
                    ? "transition-none"
                    : "transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
                style={{
                  gap: `${gap}px`,
                  transform: `translate3d(${
                    -carouselOffset + dragOffset
                  }px, 0, 0)`,
                }}
              >
                {visas.map((option) => {
                  const Icon = option.icon;

                  const imageUrl =
                    visaCardImages[
                      option.title
                    ] ?? defaultVisaCardImage;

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
                        onClick={(event) => {
                          if (
                            didSwipeRef.current
                          ) {
                            event.preventDefault();
                          }
                        }}
                      >
                        <article className="relative flex h-full min-h-[475px] w-full flex-col sm:min-h-[520px] md:min-h-[545px] xl:min-h-[585px]">
                          <div className="relative aspect-[1.34/1] overflow-hidden rounded-[20px] bg-[#ececec] sm:rounded-[24px] xl:rounded-[27px]">
                            <Image
                              src={imageUrl}
                              alt={option.title}
                              fill
                              quality={100}
                              draggable={false}
                              sizes="(max-width: 640px) 92vw, (max-width: 1279px) 46vw, 31vw"
                              className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
                            />
                          </div>

                          <div className="relative z-10 mx-[12px] -mt-[54px] flex min-h-[300px] flex-1 flex-col items-center rounded-[20px] bg-white px-4 pb-5 pt-6 text-center shadow-[0_10px_24px_rgba(0,0,0,0.06)] min-[390px]:mx-[16px] min-[390px]:-mt-[60px] min-[390px]:px-5 sm:mx-[20px] sm:-mt-[70px] sm:min-h-[325px] sm:rounded-[24px] sm:px-6 sm:pb-6 sm:pt-7 md:mx-[24px] md:-mt-[76px] md:min-h-[345px] xl:mx-[32px] xl:-mt-[92px] xl:min-h-[370px] xl:rounded-[27px] xl:px-[32px] xl:pb-[30px] xl:pt-[37px]">
                            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[13px] bg-[#fff0db] text-[#2b2768] sm:h-[50px] sm:w-[50px] sm:rounded-[14px] md:h-[54px] md:w-[54px] xl:h-[57px] xl:w-[57px] xl:rounded-[16px]">
                              <Icon className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] xl:h-[23px] xl:w-[23px]" />
                            </div>

                            <h3 className="mt-4 min-h-[44px] text-[18px] font-semibold leading-[1.2] text-[#2b2768] min-[390px]:text-[19px] sm:mt-5 sm:min-h-[50px] sm:text-[20px] md:text-[21px] xl:mt-[25px] xl:min-h-[55px] xl:text-[24px]">
                              {option.title}
                            </h3>

                            <p className="mt-3 line-clamp-3 max-w-[330px] text-[13px] leading-[1.55] text-[#74716d] min-[390px]:text-[14px] sm:mt-4 sm:text-[15px] md:text-[16px] xl:mt-[20px] xl:text-[18px]">
                              {
                                option.description
                              }
                            </p>

                            <div className="mt-auto pt-5 sm:pt-6 xl:pt-[26px]">
                              <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[13px] border border-[#ff9418] text-[#ff9418] transition-all duration-300 group-hover:bg-[#ff9418] group-hover:text-white sm:h-[48px] sm:w-[48px] sm:rounded-[14px] xl:h-[55px] xl:w-[55px] xl:rounded-[16px]">
                                <ArrowUpRightIcon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px] xl:h-[21px] xl:w-[21px]" />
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
              <div className="mt-8 flex justify-center gap-[8px] sm:mt-9 sm:gap-[9px] xl:mt-[42px] xl:gap-[10px]">
                {Array.from({
                  length: maxIndex + 1,
                }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show visa group ${
                      index + 1
                    }`}
                    onClick={() =>
                      setCurrentIndex(index)
                    }
                    className={`h-[7px] rounded-full transition-all duration-300 sm:h-[8px] ${
                      currentIndex === index
                        ? "w-[30px] bg-[#ff9418] sm:w-[34px]"
                        : "w-[7px] bg-white/45 sm:w-[8px]"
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