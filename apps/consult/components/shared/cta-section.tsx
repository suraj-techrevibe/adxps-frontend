import React from "react";
import Image from "next/image";
import Link from "next/link";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

interface CtaSectionProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CtaSection({
  heading = "Not sure which visa applies to you?",
  description =
    "Book a consultation and we'll confirm the right subclass before you spend anything on a government application fee.",
  buttonText = "Book your consultation",
  buttonHref = "/book-appointment",
}: CtaSectionProps) {
  return (
    <section className="relative mb-6 w-full overflow-hidden bg-[#2a2662] px-4 py-12 sm:px-6 sm:py-14 md:py-20">
      {/* Left ribbon - unchanged */}
      <div className="pointer-events-none absolute left-[10px] top-0 z-0 hidden md:block">
        <Image
          src="/images/visa-cta-ribbon-left.png"
          alt=""
          width={940}
          height={560}
          unoptimized
          className="h-[110px] w-[185px] object-fill lg:h-[140px] lg:w-[235px]"
        />
      </div>

      {/* Right ribbon - moved a bit more up */}
      <div className="pointer-events-none absolute z-0 hidden overflow-hidden md:block md:bottom-[32px] md:right-[25px] md:h-[110px] md:w-[270px] lg:bottom-[55px] lg:right-[37px] lg:h-[133px] lg:w-[333px]">
        <Image
          src="/images/visa-cta-ribbon-right.png"
          alt=""
          fill
          sizes="333px"
          unoptimized
          className="object-fill"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[80rem] flex-col items-center text-center">
        <RevealWrapper>
          <h2 className="mx-auto max-w-4xl text-[26px] font-bold leading-[1.15] tracking-tight text-[#ff9418] sm:text-[30px] md:text-[34px] lg:text-[36px]">
            {heading}
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={0.12}>
          <p className="mx-auto mt-4 max-w-4xl text-[14px] leading-6 text-[#8b887d] sm:text-[15px] sm:leading-relaxed md:text-[16px]">
            {description}
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.24} className="my-6 w-full">
          <div className="flex w-full justify-center">
            <Link
              prefetch={false}
              href={buttonHref}
              className="flex h-[54px] w-full max-w-[320px] items-center justify-center border border-white bg-[#ff9418] px-5 text-center text-[17px] font-normal text-white transition-colors duration-300 hover:bg-[#eb8508] sm:h-[56px] sm:w-auto sm:min-w-[280px] sm:max-w-none sm:px-8 sm:text-xl"
              style={{ borderRadius: "70px 0 70px 0" }}
            >
              {buttonText}
            </Link>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}