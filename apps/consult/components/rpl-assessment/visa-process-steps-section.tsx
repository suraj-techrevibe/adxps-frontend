"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { visaProcessSteps } from "@/constants/rpl";

export function VisaProcessStepsSection() {
  const patternId = "visa-steps-pattern";
  const stepsPerPage = 4;

  const totalPages = Math.ceil(
    visaProcessSteps.length / stepsPerPage,
  );

  const [activePage, setActivePage] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerCurrentXRef = useRef<number | null>(null);

  const pages = Array.from(
    { length: totalPages },
    (_, pageIndex) =>
      visaProcessSteps.slice(
        pageIndex * stepsPerPage,
        pageIndex * stepsPerPage + stepsPerPage,
      ),
  );

  const handlePrevious = () => {
    setActivePage((current) =>
      current === 0 ? totalPages - 1 : current - 1,
    );
  };

  const handleNext = () => {
    setActivePage((current) =>
      current === totalPages - 1 ? 0 : current + 1,
    );
  };

  const resetDrag = () => {
    pointerStartXRef.current = null;
    pointerCurrentXRef.current = null;

    setDragOffset(0);
    setIsDragging(false);
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointerStartXRef.current = event.clientX;
    pointerCurrentXRef.current = event.clientX;

    setDragOffset(0);
    setIsDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (pointerStartXRef.current === null) {
      return;
    }

    pointerCurrentXRef.current = event.clientX;

    const distance =
      event.clientX - pointerStartXRef.current;

    const sliderWidth =
      sliderRef.current?.clientWidth ?? 600;

    const maximumDrag = Math.max(
      sliderWidth * 0.45,
      120,
    );

    const limitedDistance = Math.max(
      -maximumDrag,
      Math.min(maximumDrag, distance),
    );

    setDragOffset(limitedDistance);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (
      pointerStartXRef.current === null ||
      pointerCurrentXRef.current === null
    ) {
      resetDrag();
      return;
    }

    const distance =
      pointerCurrentXRef.current -
      pointerStartXRef.current;

    const sliderWidth =
      sliderRef.current?.clientWidth ?? 600;

    const threshold = Math.min(
      Math.max(sliderWidth * 0.12, 50),
      90,
    );

    if (Math.abs(distance) >= threshold) {
      if (distance < 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    resetDrag();
  };

  const handlePointerCancel = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    resetDrag();
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#2b2570] py-14 sm:py-16 md:py-20">
      <svg
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="50"
              y="0"
              width="70.7"
              height="70.7"
              transform="rotate(45 50 50)"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />

            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />

            <circle
              cx="100"
              cy="0"
              r="22"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />

            <circle
              cx="0"
              cy="100"
              r="22"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />

            <circle
              cx="100"
              cy="100"
              r="22"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </pattern>

          <linearGradient
            id="visa-steps-fade"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor="#2b2570"
              stopOpacity="0"
            />

            <stop
              offset="70%"
              stopColor="#221c58"
              stopOpacity="0.5"
            />

            <stop
              offset="100%"
              stopColor="#1a1546"
              stopOpacity="0.75"
            />
          </linearGradient>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill={`url(#${patternId})`}
        />

        <rect
          width="100%"
          height="100%"
          fill="url(#visa-steps-fade)"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-[80rem] px-6">
        <h2 className="text-center text-[32px] font-bold leading-tight text-white sm:text-[36px] md:text-[40px]">
          Documents required
        </h2>

        <div className="relative mt-10 sm:mt-12">
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous document requirements"
            className="absolute left-0 top-[28px] z-30 flex size-12 -translate-y-1/2 items-center justify-center text-white transition-transform duration-300 hover:scale-110 sm:size-14"
          >
            <ChevronLeft
              className="size-11 sm:size-14"
              strokeWidth={2.5}
            />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next document requirements"
            className="absolute right-0 top-[28px] z-30 flex size-12 -translate-y-1/2 items-center justify-center text-white transition-transform duration-300 hover:scale-110 sm:size-14"
          >
            <ChevronRight
              className="size-11 sm:size-14"
              strokeWidth={2.5}
            />
          </button>

          <div className="pointer-events-none absolute left-12 right-12 top-[27px] h-[3px] bg-white sm:left-16 sm:right-16" />

          <div
            ref={sliderRef}
            className={`overflow-hidden px-12 sm:px-16 ${
              isDragging
                ? "cursor-grabbing"
                : "cursor-grab"
            }`}
            style={{
              touchAction: "pan-y",
              userSelect: "none",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <div
              className={`flex ${
                isDragging
                  ? "transition-none"
                  : "transition-transform duration-700 ease-in-out"
              }`}
              style={{
                transform: `translate3d(calc(-${
                  activePage * 100
                }% + ${dragOffset}px), 0, 0)`,
              }}
            >
              {pages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid min-w-full shrink-0 grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7"
                >
                  {page.map((step) => (
                    <div
                      key={step.id}
                      className="relative flex flex-col items-center text-center"
                    >
                      <div className="relative z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff8f1f] text-[22px] font-bold text-white shadow-md sm:h-16 sm:w-16 sm:text-[26px]">
                        {step.number}
                      </div>

                      <h3 className="mt-6 max-w-[260px] text-[18px] font-extrabold leading-tight text-[#ff8f1f] sm:text-[20px]">
                        {step.title}
                      </h3>

                      <p className="mt-4 max-w-[260px] text-[15px] leading-6 text-white sm:text-[16px] sm:leading-7">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {pages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActivePage(index)}
              aria-label={`Show document group ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activePage === index
                  ? "w-8 bg-[#ff8f1f]"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}