import Image from "next/image";

import { visaCategoryItems } from "@/constants/visa-refusal";

const categoryIcons: Record<string, string> = {
  "Visa Refusal": "/images/visa-refusal-category-icon.svg",
  "Visa Cancellation": "/images/visa-cancellation-category-icon.svg",
  "ART Review": "/images/art-review-category-icon.svg",
  "Judicial Review And Court Appeals":
    "/images/judicial-review-category-icon.svg",
};

export function VisaCategoriesSection() {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-12 pt-5 min-[390px]:px-4 sm:px-6 sm:pb-14 sm:pt-6 md:px-8 md:pb-16 md:pt-8 lg:px-10 xl:px-6 xl:pb-20">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[17px] w-[17px] object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
            />

            <span className="text-[10px] font-bold tracking-[0.14em] text-[#2c1f6b] min-[390px]:text-[11px] sm:text-[13px] sm:tracking-[0.18em]">
              VISA CATEGORIES
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[46px] xl:text-5xl">
            Our Lawyers Are Experts in These Areas
          </h2>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-4xl grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-10 sm:gap-5 md:mt-12 md:gap-6 lg:gap-8">
          {visaCategoryItems.map((item) => {
            const iconSrc = categoryIcons[item.title];

            return (
              <article
                key={item.id}
                className="flex h-full min-w-0 flex-col rounded-[16px] bg-white p-3.5 shadow-[0_8px_24px_-12px_rgba(36,26,94,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(36,26,94,0.24)] min-[390px]:p-4 sm:rounded-[20px] sm:p-5 md:rounded-[24px] md:p-6 lg:p-7 xl:rounded-3xl xl:p-8"
              >
                {iconSrc && (
                  <div className="mb-3 flex h-[44px] w-[44px] items-center justify-center min-[390px]:h-[48px] min-[390px]:w-[48px] sm:mb-4 sm:h-[56px] sm:w-[56px] md:h-[64px] md:w-[64px] xl:mb-6 xl:h-20 xl:w-20">
                    <Image
                      src={iconSrc}
                      alt=""
                      width={80}
                      height={80}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}

                <h3 className="break-words text-[14px] font-extrabold leading-[1.3] text-[#241a5e] min-[390px]:text-[15px] sm:text-[18px] md:text-[20px] lg:text-[21px] xl:text-2xl xl:leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 break-words text-[10.5px] leading-[1.55] text-muted-foreground min-[390px]:text-[11px] sm:mt-3 sm:text-[12.5px] sm:leading-5 md:text-[14px] md:leading-6 lg:text-[15px] xl:text-base xl:leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}