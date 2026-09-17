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
  const [visibleCards, setVisibleCards] = useState(3);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const gap = 42;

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
      } else if (width < 1024) {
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
      <div className="relative z-30 mx-auto w-full max-w-[1800px] px-5 pt-[72px] sm:px-8 md:px-12 md:pt-[82px] xl:px-[110px] xl:pt-[95px]">
        <div className="relative mx-auto min-h-[620px] w-full max-w-[1580px] md:min-h-[640px] lg:min-h-[650px]">
          <RevealWrapper>
            <div className="relative ml-auto min-h-[605px] w-full rounded-[42px] bg-[#ffe4c2] px-7 pb-[32px] pt-10 md:px-10 lg:w-[71%] lg:px-0 lg:pb-[34px] lg:pt-0">
              <div className="w-full lg:pl-[355px] lg:pr-[70px] lg:pt-[120px] xl:pl-[390px] xl:pr-[80px] xl:pt-[128px]">
                <p className="text-[14px] font-medium uppercase tracking-[0.22em] text-[#2b2768] md:text-[16px]">
                  Visa Types At A Glance
                </p>

                <h2 className="mt-[18px] max-w-[640px] text-[42px] font-bold leading-[1.08] tracking-[-1px] text-[#2b2768] md:text-[52px] xl:text-[58px]">
                  Get our best offers quickly
                </h2>

                <p className="mt-[22px] max-w-[690px] text-[18px] leading-[1.5] text-[#74716d] md:text-[21px] xl:text-[23px]">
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
                  className="relative z-40 mt-[24px] inline-flex h-[66px] min-w-[295px] items-center justify-center rounded-[15px] bg-[#ff9418] px-10 text-[21px] font-medium text-white transition-colors duration-300 hover:bg-[#eb8508] md:min-w-[320px] md:text-[23px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper
            delay={0.15}
            className="relative z-40 mx-auto -mt-[25px] w-full max-w-[620px] lg:absolute lg:left-0 lg:top-[70px] lg:mt-0 lg:w-[47%] lg:max-w-[720px]"
          >
            <div className="relative aspect-[1/1.07] overflow-hidden border-[16px] border-[#34306d] bg-[#d9d9d9] shadow-[0_10px_18px_rgba(0,0,0,0.12)] xl:border-[17px]">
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

              <div className="absolute left-[4%] top-[8%] z-20 flex min-h-[56px] items-center gap-[10px] rounded-[9px] bg-white px-[14px] py-[9px] shadow-[0_5px_14px_rgba(0,0,0,0.12)]">
                <GraduationCapIcon className="h-[18px] w-[18px] shrink-0 text-[#27235f]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  Education
                  <br />
                  Counselling
                </span>
              </div>

              <div className="absolute right-[3%] top-[22%] z-20 flex min-h-[56px] items-center gap-[10px] rounded-[9px] bg-white px-[14px] py-[9px] shadow-[0_5px_14px_rgba(0,0,0,0.12)]">
                <LandmarkIcon className="h-[18px] w-[18px] shrink-0 text-[#27235f]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  College
                  <br />
                  Admissions
                </span>
              </div>

              <div className="absolute left-[2%] top-[57%] z-20 flex min-h-[56px] items-center gap-[10px] rounded-[9px] bg-white px-[14px] py-[9px] shadow-[0_5px_14px_rgba(0,0,0,0.12)]">
                <LanguagesIcon className="h-[18px] w-[18px] shrink-0 text-[#ff9418]" />

                <span className="text-[11px] font-medium leading-[14px] text-[#292929] md:text-[12px]">
                  PTE
                  <br />
                  Preparation
                </span>
              </div>

              <div className="absolute bottom-[6%] right-[7%] z-20 flex min-h-[56px] items-center gap-[10px] rounded-[9px] bg-white px-[14px] py-[9px] shadow-[0_5px_14px_rgba(0,0,0,0.12)]">
                <PlaneIcon className="h-[18px] w-[18px] shrink-0 text-[#37a7d7]" />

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

      <div className="relative z-10 bg-[#17115e] pb-[115px] pt-[215px] md:pt-[225px] lg:pt-[230px] xl:pt-[240px]">
        <svg
          className="pointer-events-none absolute left-0 top-0 h-[150px] w-full md:h-[160px] xl:h-[170px]"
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

        <div className="relative z-20 mx-auto w-full max-w-[1660px] px-5 sm:px-8 md:px-12 xl:px-[70px]">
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
                        <article className="relative flex h-full min-h-[585px] w-full flex-col">
                          <div className="relative aspect-[1.34/1] overflow-hidden rounded-[27px] bg-[#ececec]">
                            <Image
                              src={imageUrl}
                              alt={option.title}
                              fill
                              quality={100}
                              draggable={false}
                              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 31vw"
                              className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
                            />
                          </div>

                          <div className="relative z-10 mx-[32px] -mt-[92px] flex min-h-[370px] flex-1 flex-col items-center rounded-[27px] bg-white px-[32px] pb-[30px] pt-[37px] text-center">
                            <div className="flex h-[57px] w-[57px] shrink-0 items-center justify-center rounded-[16px] bg-[#fff0db] text-[#2b2768]">
                              <Icon className="h-[23px] w-[23px]" />
                            </div>

                            <h3 className="mt-[25px] min-h-[55px] text-[22px] font-semibold leading-[1.2] text-[#2b2768] xl:text-[24px]">
                              {option.title}
                            </h3>

                            <p className="mt-[20px] line-clamp-3 max-w-[330px] text-[16px] leading-[1.55] text-[#74716d] xl:text-[18px]">
                              {
                                option.description
                              }
                            </p>

                            <div className="mt-auto pt-[26px]">
                              <span className="flex h-[55px] w-[55px] items-center justify-center rounded-[16px] border border-[#ff9418] text-[#ff9418] transition-all duration-300 group-hover:bg-[#ff9418] group-hover:text-white">
                                <ArrowUpRightIcon className="h-[21px] w-[21px]" />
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
              <div className="mt-[42px] flex justify-center gap-[10px]">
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