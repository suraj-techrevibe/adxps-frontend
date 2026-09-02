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
  description = "Book a consultation and we'll confirm the right subclass before you spend anything on a government application fee.",
  buttonText = "Book your consultation",
  buttonHref = "/book-appointment",
}: CtaSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#2a2662] px-6 py-16 md:py-20 mb-6">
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

      <div className="relative z-10 mx-auto flex w-full max-w-[80rem] flex-col items-center text-center">
        <RevealWrapper>
          <h2 className="text-[28px] font-bold leading-tight tracking-tight text-[#ff9418] sm:text-[32px] md:text-[36px]">
            {heading}
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={0.12}>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-[#8b887d] md:text-[16px]">
            {description}
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.24} className="my-6 w-full">
          <div className="flex w-full justify-center">
            <Link
              prefetch={false}
              href={buttonHref}
              className="flex h-[56px] w-full max-w-full items-center justify-center border border-white bg-[#ff9418] px-8 text-xl font-normal text-white transition-colors duration-300 hover:bg-[#eb8508] sm:w-auto sm:min-w-[280px]"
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
