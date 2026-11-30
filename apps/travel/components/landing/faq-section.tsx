"use client";

import React, { useState, useCallback } from "react";
import { faqs } from "@/constants/faqs";

// Types

interface Faq {
  id: string;
  question: string;
  answer: string;
}

// Decorative Icons

function PlaneIcon(): React.ReactElement {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 48 48"
      fill="none"
      className="w-5 h-5 md:w-8 md:h-8 lg:w-10 lg:h-10"
    >
      <path
        d="M6 24L20 16l2-10 4 2-2 10 10 6-1 4-11-3-3 8-4-1 1-8-10-3 1-4z"
        stroke="#C4A882"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}

function LuggageIcon(): React.ReactElement {
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 44 52"
      fill="none"
      className="w-4 h-5 md:w-7 md:h-8 lg:w-9 lg:h-10"
    >
      <rect
        x="8"
        y="14"
        width="28"
        height="32"
        rx="3"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M15 14V10a7 7 0 0114 0v4"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <line
        x1="22"
        y1="20"
        x2="22"
        y2="40"
        stroke="#C4A882"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <line
        x1="8"
        y1="28"
        x2="36"
        y2="28"
        stroke="#C4A882"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <circle
        cx="11"
        cy="47"
        r="3"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <circle
        cx="33"
        cy="47"
        r="3"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

function GlobeIcon(): React.ReactElement {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 44 44"
      fill="none"
      className="w-5 h-5 md:w-7 md:h-7 lg:w-9 lg:h-9"
    >
      <circle
        cx="22"
        cy="20"
        r="14"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />
      <ellipse
        cx="22"
        cy="20"
        rx="6"
        ry="14"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />
      <line
        x1="8"
        y1="20"
        x2="36"
        y2="20"
        stroke="#C4A882"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d="M22 34 C18 38 18 44 22 44 C26 44 26 38 22 34Z"
        fill="#F5A623"
        opacity="0.8"
      />
      <circle cx="22" cy="32" r="3" fill="#F5A623" opacity="0.9" />
    </svg>
  );
}

function CameraIcon(): React.ReactElement {
  return (
    <svg
      width="32"
      height="28"
      viewBox="0 0 48 40"
      fill="none"
      className="w-5 h-4 md:w-8 md:h-6 lg:w-10 lg:h-8"
    >
      <rect
        x="2"
        y="10"
        width="44"
        height="28"
        rx="4"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <circle
        cx="24"
        cy="24"
        r="8"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M16 10l4-8h8l4 8"
        stroke="#C4A882"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <circle cx="38" cy="16" r="2" fill="#C4A882" opacity="0.5" />
    </svg>
  );
}

// FAQ Item

interface FaqItemProps {
  faq: Faq;
  index: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: FaqItemProps): React.ReactElement {
  const serial = String(index + 1).padStart(2, "0");

  return (
    <div className="border-b" style={{ borderColor: "rgba(196,168,130,0.35)" }}>
      {/* Row: SN + Question + X/+ toggle */}
      <button
        onClick={() => onToggle(faq.id)}
        className="w-full flex items-center gap-3 md:gap-5 py-3 md:py-5 text-left group"
        aria-expanded={isOpen}
      >
        {/* Serial number */}
        <span
          className="flex-shrink-0"
          style={{
            color: "#F59E0B",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 400,
            fontSize: "36px",
            lineHeight: "58px",
            letterSpacing: "0%",
            minWidth: "48px",
          }}
        >
          {serial}
        </span>

        {/* Question */}
        <span
          className="flex-1 font-semibold"
          style={{
            color: "#F59E0B",
            fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
            lineHeight: 1.4,
          }}
        >
          {faq.question}
        </span>

        {/* X / + icon */}
        <span
          className="flex-shrink-0 flex items-center justify-center rounded-full transition-colors"
          style={{
            width: "28px",
            height: "28px",
            border: "1.5px solid #E8A020",
            color: "#E8A020",
            fontSize: "1rem",
            fontWeight: 300,
            lineHeight: 1,
          }}
        >
          {isOpen ? (
            // ✕ close
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path
                d="M1 1l10 10M11 1L1 11"
                stroke="#E8A020"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            // + open
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1v10M1 6h10"
                stroke="#E8A020"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      </button>

      {/* Answer — slides open */}
      {isOpen && (
        <div
          className="pb-3 md:pb-5 pl-[36px] md:pl-[48px] pr-4 md:pr-10"
          style={{
            color: "#7A6A52",
            fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
            lineHeight: 1.75,
          }}
        >
          {faq.answer}
        </div>
      )}
    </div>
  );
}

// Main Section

export function FaqSection(): React.ReactElement {
  const [openId, setOpenId] = useState<string | null>(null);
  const [visibleFaqs, setVisibleFaqs] = useState<Faq[]>(faqs as Faq[]);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_DOMAIN_API}/faqs/public/TRAVEL`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : []))
      .then((items: Faq[]) => {
        if (Array.isArray(items) && items.length) setVisibleFaqs(items);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const handleToggle = useCallback((id: string): void => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="faqs"
      className="relative w-full overflow-hidden px-4 md:px-6 lg:px-10 py-10 md:py-16"
      style={{
        background: "#ffff",
        minHeight: "650px",
        height: "auto",
      }}
    >
      {/* Decorative corner icons */}
      <div className="absolute top-3 md:top-6 left-3 md:left-8 pointer-events-none opacity-40 md:opacity-60">
        <PlaneIcon />
      </div>
      <div className="absolute top-2 md:top-4 right-3 md:right-10 pointer-events-none opacity-40 md:opacity-60">
        <LuggageIcon />
      </div>
      <div className="absolute bottom-3 md:bottom-6 left-3 md:left-8 pointer-events-none opacity-40 md:opacity-60">
        <GlobeIcon />
      </div>
      <div className="absolute bottom-3 md:bottom-8 right-3 md:right-10 pointer-events-none opacity-40 md:opacity-60">
        <CameraIcon />
      </div>

      {/* Two-column layout */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8 md:gap-16 items-center max-w-[80rem] mx-auto">
        {/* LEFT — heading block */}
        <div className="w-full md:w-[300px] flex-shrink-0">
          <h2
            className="font-extrabold mb-3 md:mb-4"
            style={{
              color: "#1a1a4e",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              lineHeight: 1.2,
            }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-sm md:text-base"
            style={{ color: "#7A6A52", lineHeight: 1.7 }}
          >
            Have questions? Find quick answers to the most common inquiries
            about our features, services, and how everything works.
          </p>
        </div>

        {/* RIGHT — FAQ accordion */}
        <div
          className="flex-1 w-full overflow-y-auto"
          style={{ maxHeight: "600px" }}
        >
          {visibleFaqs.map((faq, index) => (
            <FaqItem
              key={faq.id}
              faq={faq}
              index={index}
              isOpen={openId === faq.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
