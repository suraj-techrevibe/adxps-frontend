import React from "react";
import Image from "next/image";
import Link from "next/link";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function VisaCtaSection() {
  return (
    <section className="relative h-[312px] w-full overflow-hidden bg-[#2a2662] px-6 md:px-10 xl:px-14">
      {/* EXACT FIGMA LEFT RIBBON */}
      <div className="pointer-events-none absolute left-[10px] top-0 z-0 hidden md:block">
        <Image
          src="/images/visa-cta-ribbon-left.png"
          alt=""
          width={940}
          height={560}
          unoptimized
          className="h-[140px] w-[235px] object-fill"
        />
      </div>

      {/* EXACT FIGMA RIGHT RIBBON */}
      <div className="pointer-events-none absolute bottom-0 right-[23px] z-0 hidden md:block">
        <Image
          src="/images/visa-cta-ribbon-right.png"
          alt=""
          width={1140}
          height={544}
          unoptimized
          className="h-[136px] w-[285px] object-fill"
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1650px] flex-col items-center pt-[55px] text-center">
        <RevealWrapper>
          <h2 className="text-[32px] font-bold leading-none tracking-tight text-[#ff9418] sm:text-[36px] md:text-[40px] lg:text-[44px]">
            Not sure which visa applies to you?
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={0.12}>
          <p className="mt-[25px] max-w-[1480px] text-[17px] leading-[1.25] text-[#8b887d] md:text-[20px] lg:text-[21px]">
            Book a consultation and we&apos;ll confirm the right subclass before
            you spend anything on a government application fee.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.24}>
          <Link
            prefetch={false}
            href="/book-appointment"
            className="mt-[27px] inline-flex h-[72px] min-w-[388px] items-center justify-center border border-white bg-[#ff9418] px-[36px] text-[24px] font-normal text-white transition-colors duration-300 hover:bg-[#eb8508]"
            style={{
              borderRadius: "70px 0 70px 0",
            }}
          >
            Book your consultation
          </Link>
        </RevealWrapper>
      </div>
    </section>
  );
}