import Image from "next/image";
import Link from "next/link";

export default function InsuranceQuoteCta() {
  return (
    <section className="relative w-full bg-[#fef5e6] pb-[96px] pt-[22px] sm:pb-[102px] sm:pt-[24px] md:pb-[108px] md:pt-[26px] lg:pb-[116px] lg:pt-[28px] xl:pb-[126px] xl:pt-[30px]">
      <div className="relative w-full overflow-hidden bg-[#2b2768]">
        <div className="relative w-full xl:aspect-[1800/312]">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/insurance-quote-ribbons.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center xl:object-fill"
            />
          </div>

          <div className="relative z-10 flex min-h-[270px] w-full flex-col items-center justify-center px-5 py-9 text-center sm:min-h-[280px] sm:px-8 md:min-h-[290px] md:px-10 lg:min-h-[300px] lg:px-[82px] xl:absolute xl:inset-0 xl:min-h-0 xl:px-[96px] xl:py-0">
            <h2 className="font-display text-[29px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#f7941e] sm:text-[32px] md:text-[35px] lg:text-[37px] xl:text-[38px]">
              Get a health cover quote
            </h2>

            <p className="mt-[17px] max-w-[1050px] text-[14px] font-normal leading-[1.5] text-[#858470] sm:text-[15px] md:text-[16px] lg:text-[17px] xl:mt-[18px] xl:text-[18px]">
              Tell us your visa subclass and course length, and we&apos;ll
              compare policies for you.
            </p>

            <Link
              href="/book-appointment"
              className="relative mt-[22px] h-[52px] w-full max-w-[285px] transition-opacity duration-200 hover:opacity-90 sm:h-[54px] sm:max-w-[295px] md:h-[56px] md:max-w-[305px] lg:h-[58px] lg:max-w-[316px] xl:mt-[22px] xl:h-[59px] xl:w-[326px] xl:max-w-none"
            >
              <svg
                viewBox="0 0 387 70"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M69 1
                     H386
                     C384 20 378 35 365 47
                     C349 62 328 69 301 69
                     H1
                     C1 31 31 1 69 1
                     Z"
                  fill="#f7941e"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </svg>

              <span className="absolute inset-0 flex items-center justify-center pb-[1px] text-[17px] font-medium text-white sm:text-[18px] md:text-[19px] lg:text-[20px] xl:text-[22px]">
                Book your consultation
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}