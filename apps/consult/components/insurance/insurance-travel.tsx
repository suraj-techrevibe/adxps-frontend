import Image from "next/image";
import Link from "next/link";

export default function InsuranceTravel() {
  return (
    <section className="relative -mt-[20px] w-full bg-[#fef5e6] pb-[26px] sm:-mt-[26px] sm:pb-[28px] md:-mt-[32px] md:pb-[30px] lg:-mt-[42px] lg:pb-[32px] xl:-mt-[54px] xl:pb-[36px]">
      <div className="mx-auto w-full max-w-[1720px] px-5 sm:px-7 md:px-10 lg:px-[82px] xl:px-[96px]">
        <div className="relative mx-auto flex w-full max-w-[1565px] flex-col items-center overflow-hidden rounded-[32px] bg-[#848381] px-5 py-9 text-center sm:rounded-[38px] sm:px-8 sm:py-10 md:rounded-[44px] md:px-10 md:py-11 lg:rounded-[52px] lg:px-14 xl:h-[420px] xl:rounded-[60px] xl:px-[70px] xl:py-0">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/insurance-travel-ribbons.png"
              alt=""
              fill
              sizes="(max-width: 1279px) 100vw, 1565px"
              className="object-cover object-center xl:object-fill"
            />
          </div>

          <div className="relative z-10 flex w-full flex-col items-center xl:h-full">
            <div className="flex items-center justify-center gap-[9px] xl:mt-[37px]">
              <Image
                src="/images/insurance-travel-label-icon.png"
                alt=""
                width={24}
                height={24}
                className="h-[18px] w-[18px] object-contain sm:h-[19px] sm:w-[19px] xl:h-[20px] xl:w-[20px]"
              />

              <span className="text-[11px] font-medium uppercase tracking-[0.19em] text-[#2a2662] sm:text-[12px] xl:text-[14px]">
                Travel
              </span>
            </div>

            <h2 className="font-display mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#2a2662] sm:text-[33px] md:text-[37px] lg:text-[41px] xl:mt-[27px] xl:text-[46px]">
              Travel insurance &amp; flight bookings
            </h2>

            <p className="mx-auto mt-6 max-w-[1280px] text-[15px] font-normal leading-[1.55] text-white sm:text-[17px] md:text-[19px] lg:text-[21px] xl:mt-[34px] xl:text-[23px] xl:leading-[1.55]">
              <span className="xl:block">
                For the trip itself, we coordinate travel insurance and flight
                bookings through our sister brand, AD Travel
              </span>

              <span className="xl:block">
                &amp; Tours, so your travel and visa documents line up on the
                same timeline.
              </span>
            </p>

            <Link
              href="/contact"
              className="mt-8 flex h-[54px] w-full max-w-[260px] items-center justify-center rounded-[14px] bg-[#f7941e] px-6 text-[18px] font-medium text-white transition-opacity duration-200 hover:opacity-90 sm:h-[58px] sm:max-w-[285px] sm:text-[19px] md:h-[62px] md:max-w-[305px] md:text-[20px] lg:h-[66px] lg:max-w-[325px] lg:text-[22px] xl:mt-[52px] xl:h-[72px] xl:w-[352px] xl:max-w-none xl:rounded-[18px] xl:text-[26px]"
            >
              Get travel cover
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}