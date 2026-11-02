import React from "react";
import Image from "next/image";
import Link from "next/link";

function CornerBracket({ corner }: { corner: "tl" | "tr" | "bl" | "br" }): React.ReactElement {
  const positions: Record<string, string> = {
    tl: "top-8 left-8 border-t border-l rounded-tl-sm",
    tr: "top-8 right-8 border-t border-r rounded-tr-sm",
    bl: "bottom-8 left-8 border-b border-l rounded-bl-sm",
    br: "bottom-8 right-8 border-b border-r rounded-br-sm",
  };
  return (
    <div className={`absolute ${positions[corner]} w-10 h-10 md:w-14 md:h-14 border-[#D4AF6A]/20 pointer-events-none`} />
  );
}

export default function KirtanHoracSection(): React.ReactElement {
  return (
    <section className="relative w-full overflow-hidden min-h-[420px] md:min-h-[520px] flex flex-col items-center justify-center">
      {/* Background image */}
      <Image
        src="/kirtan-saanjh/hora2.jpg"
        alt="HORAC Nepal — supporting children"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Subtle gold texture dots */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[radial-gradient(circle,#D4AF6A_1px,transparent_1px)] bg-[length:32px_32px]" />

      {/* Gold border accent — top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent pointer-events-none" />

      {/* Corner brackets */}
      <CornerBracket corner="tl" />
      <CornerBracket corner="tr" />
      <CornerBracket corner="bl" />
      <CornerBracket corner="br" />

      {/* Floating background ornaments */}
      <div className="absolute left-6 md:left-16 top-1/4 opacity-[0.06] pointer-events-none hidden md:block">
        <Image src="/kirtan-saanjh/lotus.png" alt="" width={80} height={66} />
      </div>
      <div className="absolute right-6 md:right-16 bottom-1/3 opacity-[0.05] pointer-events-none hidden md:block">
        <Image src="/kirtan-saanjh/lotus.png" alt="" width={64} height={54} />
      </div>

      {/* Bottom wave SVG */}
      <svg className="absolute bottom-0 left-0 w-full pointer-events-none z-10" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: "clamp(30px, 6vw, 60px)" }}>
        <path d="M0 20 Q360 60 720 30 Q1080 0 1440 40 L1440 60 L0 60 Z" fill="#291604" opacity="0.95" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-10 md:py-14 w-full max-w-3xl">

        {/* Top lotus divider */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-px bg-gradient-to-r from-transparent to-[#D4AF6A]/60" />
          <div className="drop-shadow-[0_0_14px_rgba(212,175,106,0.6)]">
            <Image src="/kirtan-saanjh/lotus.png" alt="" width={52} height={44} className="opacity-100" />
          </div>
          <div className="w-14 h-px bg-gradient-to-l from-transparent to-[#D4AF6A]/60" />
        </div>

        {/* "10%" stat */}
        <p
          className="italic leading-none drop-shadow-[0_2px_20px_rgba(212,175,106,0.4)] text-[#D4AF6A] font-bold tracking-[0.02em] font-['Georgia',_'Times_New_Roman',_serif] mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 5rem)",
          }}
        >
          10%
        </p>

        {/* Subtitle */}
        <p className="text-white/80 text-[clamp(0.95rem,2vw,1.1rem)] leading-relaxed max-w-lg mb-4">
          of every ticket <span className="text-[#D4AF6A] font-semibold">and</span>{" "}
          every support makes a difference.
        </p>

        {/* Gold divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-px bg-gradient-to-r from-transparent to-[#D4AF6A]/50" />
          <span className="text-[#D4AF6A] text-xs drop-shadow-[0_0_6px_rgba(212,175,106,0.6)]">✦</span>
          <div className="w-10 h-px bg-gradient-to-l from-transparent to-[#D4AF6A]/50" />
        </div>

        {/* Glass card */}
        <div className="w-full max-w-xl bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-5 md:p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] mb-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            {/* HORAC logo */}
            <div className="flex-shrink-0 relative w-20 h-20 md:w-24 md:h-24">
              <Image
                src="/kirtan-saanjh/horalogo.png"
                alt="HORAC Nepal"
                fill
                className="object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.15)]"
              />
            </div>
            {/* Text */}
            <div className="text-center md:text-left flex-1">
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                Every gathering gives back to{" "}
                <span className="text-[#D4AF6A] font-semibold">HORAC Nepal</span> — supporting
                children with a safe home, education, and hope.
              </p>
            </div>
          </div>
        </div>

        {/* CTA button */}
        <Link
          href="https://horac.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md border border-[#D4AF6A]/40 text-[#D4AF6A] text-sm font-semibold tracking-widest uppercase transition-all hover:bg-[#D4AF6A]/10 hover:border-[#D4AF6A]/70 mb-6"
        >
          Support the Cause
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-current">
            <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        {/* Bottom lotus divider */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-px bg-gradient-to-r from-transparent to-[#D4AF6A]/40" />
          <div className="drop-shadow-[0_0_10px_rgba(212,175,106,0.4)]">
            <Image src="/kirtan-saanjh/lotus.png" alt="" width={44} height={36} className="opacity-100" />
          </div>
          <div className="w-14 h-px bg-gradient-to-l from-transparent to-[#D4AF6A]/40" />
        </div>

      </div>
    </section>
  );
}
