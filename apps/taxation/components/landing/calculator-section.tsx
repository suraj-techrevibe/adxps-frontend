"use client";

import React, { useState } from "react";
import Image from "next/image";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { TaxCalculatorForm } from "@/components/landing/tax-calculator-form";

const InfoCardContent = () => (
  <>
    <svg width="48" height="32" viewBox="0 0 60 39" fill="none">
      <path d="M30 2L57.5 37H2.5L30 2Z" fill="#DE3A4B" stroke="#DE3A4B" strokeWidth="2" strokeLinejoin="round" />
      <text x="30" y="32" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">!</text>
    </svg>
    <p className="text-center font-normal" style={{ color: "#DE3A4B", fontSize: 16 }}>
      Important Information
    </p>
    <p className="text-center text-sm" style={{ color: "#424141" }}>
      This calculator provides an estimate of your tax return for the financial year
      2024–2025. Updated annually in line with the ATO&apos;s PAYG schedules.
    </p>
  </>
);

export function CalculatorSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="calculator" className="overflow-hidden">

      {/* ── Desktop (≥1024px) ── */}
      <div className="hidden lg:flex items-center w-full" style={{ height: 648 }}>

        <RevealWrapper>
          <div
            className="relative shrink-0 overflow-hidden"
            style={{
              width: 750,
              height: 530,
              borderRadius: 30,
              transform: "perspective(1000px) rotateY(15deg)",
              transformOrigin: "left center",
              marginLeft: 0,
              marginRight: -304,
              zIndex: 10,
            }}
          >
            <Image
              src="/images/pen.png"
              alt="Tax documents and pen"
              fill
              className="object-cover"
              sizes="633px"
            />
          </div>
        </RevealWrapper>

        <div className="relative self-stretch z-20" style={{ width: 971 }}>
          <div
            className="absolute pointer-events-none"
            style={{
              width: 967,
              height: 648,
              top: 0,
              left: 0,
              borderRadius: 30,
              background: "linear-gradient(270.16deg, #0A0A0B 56.83%, #FFFFFF 99.99%)",
              opacity: 0.1,
              transform: "perspective(1000px) rotateY(-12deg)",
              transformOrigin: "right center",
            }}
          />

          <div
            className="absolute flex flex-col items-center"
            style={{ width: 640, right: -20, top: 101, gap: 7 }}
          >
            <RevealWrapper>
              <div className="w-full p-[20px] mt-16">
                <TaxCalculatorForm />
              </div>
            </RevealWrapper>

            {/* Desktop info trigger card */}
            <button
              onClick={() => setModalOpen(true)}
              className="flex flex-col items-center rounded-[30px] px-5 py-4 cursor-pointer hover:opacity-90 transition-opacity w-[372px]"
              style={{ background: "#F0BE83", gap: 7 }}
            >
              <svg width="48" height="32" viewBox="0 0 60 39" fill="none">
                <path d="M30 2L57.5 37H2.5L30 2Z" fill="#DE3A4B" stroke="#DE3A4B" strokeWidth="2" strokeLinejoin="round" />
                <text x="30" y="32" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">!</text>
              </svg>
              <p className="font-normal" style={{ color: "#DE3A4B", fontSize: 16 }}>
                Important Information
              </p>
              <p className="text-center text-sm" style={{ color: "#424141" }}>
                This calculator provides an estimate...{" "}
                <span className="font-medium underline">more</span>
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile (< 1024px) ── */}
      <div className="lg:hidden px-6 py-12 flex flex-col gap-6">
        <TaxCalculatorForm />
        <div
          className="flex flex-col items-center rounded-[30px] px-4 py-4"
          style={{ background: "#F0BE83", gap: 7 }}
        >
          <InfoCardContent />
        </div>
      </div>

      {/* ── Modal (desktop only) ── */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative flex flex-col items-center rounded-[30px] px-8 py-8 max-w-sm w-full mx-4 shadow-2xl"
            style={{ background: "#F0BE83", gap: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/60 hover:bg-white/90 transition-colors"
              aria-label="Close"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1L1 11" stroke="#424141" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            <svg width="60" height="39" viewBox="0 0 60 39" fill="none">
              <path d="M30 2L57.5 37H2.5L30 2Z" fill="#DE3A4B" stroke="#DE3A4B" strokeWidth="2" strokeLinejoin="round" />
              <text x="30" y="32" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">!</text>
            </svg>
            <p className="text-center font-semibold" style={{ color: "#DE3A4B", fontSize: 18 }}>
              Important Information
            </p>
            <p className="text-center text-sm leading-relaxed" style={{ color: "#424141" }}>
              This calculator provides an estimate of your tax return for the financial year
              2024–2025. Updated annually in line with the ATO&apos;s PAYG schedules.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
