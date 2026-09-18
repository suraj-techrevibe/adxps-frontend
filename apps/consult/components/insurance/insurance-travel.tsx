import Image from "next/image";
import Link from "next/link";

export default function InsuranceTravel() {
  return (
    <section className="relative -mt-[16px] w-full bg-[#fef5e6] pb-7 min-[390px]:-mt-[20px] sm:-mt-[24px] sm:pb-8 md:-mt-[30px] md:pb-9 lg:-mt-[38px] lg:pb-10 xl:-mt-[54px] xl:pb-[36px]">
      <div className="mx-auto w-full max-w-[1720px] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-[96px]">
        <div className="relative mx-auto flex w-full max-w-[1565px] flex-col items-center overflow-hidden rounded-[22px] bg-[#848381] px-4 py-8 text-center min-[390px]:rounded-[26px] min-[390px]:px-5 min-[390px]:py-9 sm:rounded-[32px] sm:px-8 sm:py-10 md:rounded-[38px] md:px-10 md:py-11 lg:rounded-[46px] lg:px-14 lg:py-12 xl:h-[420px] xl:rounded-[60px] xl:px-[70px] xl:py-0">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/insurance-travel-ribbons.png"
              alt=""
              fill
              sizes="(max-width: 1279px) 100vw, 1565px"
              className="object-cover object-center xl:object-fill"
            />
          </div>

          <div className="absolute inset-0 bg-black/[0.03]" />

          <div className="relative z-10 flex w-full flex-col items-center xl:h-full">
            <div className="flex items-center justify-center gap-2 xl:mt-[37px]">
              <Image
                src="/images/insurance-travel-label-icon.png"
                alt=""
                width={24}
                height={24}
                className="h-[17px] w-[17px] object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-[19px] sm:w-[19px] xl:h-[20px] xl:w-[20px]"
              />

              <span className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#2a2662] min-[390px]:text-[11px] sm:text-[12px] sm:tracking-[0.19em] xl:text-[14px]">
                Travel
              </span>
            </div>

            <h2 className="font-display mt-4 max-w-[900px] text-[27px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#2a2662] min-[390px]:text-[29px] sm:mt-5 sm:text-[33px] md:text-[37px] lg:text-[41px] xl:mt-[27px] xl:text-[46px]">
              Travel insurance &amp; flight bookings
            </h2>

            <p className="mx-auto mt-5 max-w-[1180px] text-[14px] font-normal leading-6 text-white/95 min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-7 md:text-[18px] md:leading-8 lg:text-[20px] xl:mt-[34px] xl:text-[23px] xl:leading-[1.55]">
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
              prefetch={false}
              href="/contact"
              className="mt-7 flex h-[50px] w-full max-w-[240px] items-center justify-center rounded-[12px] bg-[#f7941e] px-5 text-[15px] font-medium text-white shadow-[0_8px_22px_rgba(247,148,30,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_12px_26px_rgba(247,148,30,0.26)] min-[390px]:h-[52px] min-[390px]:max-w-[260px] min-[390px]:text-[16px] sm:mt-8 sm:h-[56px] sm:max-w-[285px] sm:rounded-[14px] sm:text-[18px] md:h-[60px] md:max-w-[305px] md:text-[19px] lg:h-[64px] lg:max-w-[325px] lg:text-[21px] xl:mt-[52px] xl:h-[72px] xl:w-[352px] xl:max-w-none xl:rounded-[18px] xl:text-[26px]"
            >
              Get travel cover
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}