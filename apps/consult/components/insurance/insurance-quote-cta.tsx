import Image from "next/image";
import Link from "next/link";

export default function InsuranceQuoteCta() {
  return (
    <section className="relative w-full bg-[#fef5e6] pb-8 pt-5 min-[390px]:pb-9 min-[390px]:pt-6 sm:pb-10 sm:pt-6 md:pb-11 md:pt-7 lg:pb-12 lg:pt-7 xl:pb-[50px] xl:pt-[30px]">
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

          <div className="absolute inset-0 bg-[#2b2768]/10" />

          <div className="relative z-10 flex min-h-[245px] w-full flex-col items-center justify-center px-4 py-8 text-center min-[390px]:min-h-[255px] min-[390px]:px-5 sm:min-h-[270px] sm:px-8 sm:py-9 md:min-h-[280px] md:px-10 lg:min-h-[295px] lg:px-12 xl:absolute xl:inset-0 xl:min-h-0 xl:px-[96px] xl:py-0">
            <h2 className="font-display text-[27px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#f7941e] min-[390px]:text-[29px] sm:text-[32px] md:text-[35px] lg:text-[37px] xl:text-[38px]">
              Get a health cover quote
            </h2>

            <p className="mt-4 max-w-[900px] text-[13.5px] font-normal leading-6 text-[#aaa899] min-[390px]:text-[14px] sm:text-[15px] sm:leading-7 md:text-[16px] lg:text-[17px] xl:mt-[18px] xl:max-w-[1050px] xl:text-[18px] xl:leading-[1.5]">
              Tell us your visa subclass and course length, and we&apos;ll
              compare policies for you.
            </p>

            <Link
              prefetch={false}
              href="/book-appointment"
              className="group relative mt-6 h-[50px] w-full max-w-[260px] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 min-[390px]:h-[52px] min-[390px]:max-w-[275px] sm:h-[54px] sm:max-w-[295px] md:h-[56px] md:max-w-[305px] lg:h-[58px] lg:max-w-[316px] xl:mt-[22px] xl:h-[59px] xl:w-[326px] xl:max-w-none"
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
                  className="transition-colors duration-300 group-hover:fill-[#e88716]"
                />
              </svg>

              <span className="absolute inset-0 flex items-center justify-center px-4 pb-[1px] text-[15px] font-medium text-white min-[390px]:text-[16px] sm:text-[18px] md:text-[19px] lg:text-[20px] xl:text-[22px]">
                Book your consultation
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}