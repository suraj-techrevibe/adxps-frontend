"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { visaProcessSteps } from "@/constants/rpl";

export function VisaProcessStepsSection() {
  const patternId = "visa-steps-pattern";

  const [activeStep, setActiveStep] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerCurrentXRef = useRef<number | null>(null);

  const totalSteps = visaProcessSteps.length;

  const handlePrevious = () => {
    setActiveStep((current) =>
      current === 0 ? totalSteps - 1 : current - 1,
    );
  };

  const handleNext = () => {
    setActiveStep((current) =>
      current === totalSteps - 1 ? 0 : current + 1,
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
      sliderWidth * 0.35,
      100,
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
      Math.max(sliderWidth * 0.12, 45),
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
    <section className="relative w-full overflow-hidden bg-[#2b2570] py-12 sm:py-16 md:py-20">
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

      <div className="relative z-10 mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="mx-auto w-full max-w-[900px]">
          <h2 className="text-center text-[30px] font-bold leading-tight text-white min-[390px]:text-[32px] sm:text-[36px] md:text-[40px]">
            Documents required
          </h2>

          <div className="mt-4 flex justify-center">
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] font-semibold text-white/80 sm:text-[13px]">
              {activeStep + 1} / {totalSteps}
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between sm:mt-8">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous document requirement"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#ffae45] bg-white/[0.06] text-white transition-all duration-300 hover:bg-white/[0.12] sm:h-12 sm:w-12"
            >
              <ChevronLeft
                className="h-6 w-6 sm:h-7 sm:w-7"
                strokeWidth={2.4}
              />
            </button>

            <div className="mx-4 h-px flex-1 bg-white/15" />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next document requirement"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all duration-300 hover:border-[#ffae45] hover:bg-white/[0.12] sm:h-12 sm:w-12"
            >
              <ChevronRight
                className="h-6 w-6 sm:h-7 sm:w-7"
                strokeWidth={2.4}
              />
            </button>
          </div>

          <div
            ref={sliderRef}
            className={`mt-6 w-full overflow-hidden ${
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
              className={`flex w-full ${
                isDragging
                  ? "transition-none"
                  : "transition-transform duration-500 ease-in-out"
              }`}
              style={{
                transform: `translate3d(calc(-${
                  activeStep * 100
                }% + ${dragOffset}px), 0, 0)`,
              }}
            >
              {visaProcessSteps.map((step) => (
                <div
                  key={step.id}
                  className="w-full min-w-0 shrink-0 basis-full"
                >
                  <article className="relative w-full overflow-hidden rounded-[20px] border border-white/15 bg-[#37307d]/92 p-5 shadow-[0_16px_40px_rgba(10,7,45,0.20)] backdrop-blur-[3px] min-[390px]:p-6 sm:rounded-[24px] sm:p-8 md:p-10">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#ff8f1f] text-[18px] font-bold text-white shadow-[0_8px_20px_rgba(255,143,31,0.25)] min-[390px]:h-[58px] min-[390px]:w-[58px] min-[390px]:text-[20px] sm:h-16 sm:w-16 sm:text-[24px]">
                        {step.number}
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/45 min-[390px]:text-[11px] sm:text-[12px]">
                        Document Requirement
                      </span>
                    </div>

                    <h3 className="mt-5 w-full whitespace-normal break-words text-[19px] font-extrabold leading-[1.3] text-[#ff9418] min-[390px]:text-[20px] sm:mt-6 sm:text-[23px] md:text-[25px]">
                      {step.title}
                    </h3>

                    <div className="my-5 h-px w-full bg-white/10 sm:my-6" />

                    <p className="w-full whitespace-normal break-words text-[15px] leading-[1.75] text-white/95 min-[390px]:text-[15.5px] sm:text-[16px] sm:leading-8 md:text-[17px]">
                      {step.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2">
                      <span className="h-[4px] w-10 rounded-full bg-[#ff8f1f]" />
                      <span className="h-[4px] w-4 rounded-full bg-white/15" />
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
            {visaProcessSteps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(index)}
                aria-label={`Show document requirement ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeStep === index
                    ? "w-8 bg-[#ff8f1f]"
                    : "w-2.5 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}