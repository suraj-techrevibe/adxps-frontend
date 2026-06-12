import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { footerLinks } from "@/constants/footer-links";

export function Footer() {
  return (
    <footer className="w-full max-w-[80rem] mx-auto relative md:mt-10">
      <img
        src="/icons/footer.svg"
        alt="decorative footer"
        className="pointer-events-none absolute bottom-0 -left-20 w-[560px] sm:w-[820px] opacity-80 hidden sm:block z-0 max-w-none"
      />

      <img
        src="/icons/footer.svg"
        alt="decorative footer"
        className="pointer-events-none absolute -bottom-20 -right-20 w-[560px] sm:w-[820px] opacity-80 hidden sm:block transform rotate-180 z-0 max-w-none"
      />

      <div className="relative z-10">
        <div className="px-6 py-6 flex flex-col lg:flex-row justify-between gap-6">
          <div className="flex flex-col gap-2">
            <Link prefetch={false} href="/">
              <Image
                unoptimized={true}
                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK"
                alt="logo"
                width={100}
                height={100}
                className="w-auto h-18"
              />
            </Link>

            <p className="text-md text-muted-foreground max-w-[419px]">
              We are a trusted tax-return agency dedicated to providing accurate,
              reliable, and personalized tax services for individuals and
              businesses.
            </p>

            <div className="flex flex-col gap-2">
              <div className="flex gap-2 items-center">
                <MapPinIcon className="size-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Level 6/315-321 Pitt St, Sydney NSW 2000
                </p>
              </div>

              <div className="flex gap-2 items-center">
                <MailIcon className="size-4 text-muted-foreground" />
                <Link prefetch={false} href="mailto:tax@adxps.com.au">
                  <p className="text-sm text-muted-foreground">
                    tax@adxps.com.au
                  </p>
                </Link>
              </div>

              <div className="flex gap-2 items-center">
                <PhoneIcon className="size-4 text-muted-foreground" />
                <div className="flex gap-1">
                  <Link prefetch={false} href="tel:+61290598258">
                    <p className="text-sm text-muted-foreground">
                      (02) 9059 8258
                    </p>
                  </Link>
                  <p className="text-sm text-muted-foreground">/</p>
                  <Link prefetch={false} href="tel:+61451618045">
                    <p className="text-sm text-muted-foreground">
                      +61 451 618 045
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-20">
            {footerLinks.map((item) => {
              return (
                <div key={item.title}>
                  <p className="text-base font-semibold">{item.title}</p>
                  <div className="flex flex-col gap-2 mt-2">
                    {item.items.map((subItem) => {
                      return (
                        <Link
                          prefetch={false}
                          key={subItem.title}
                          href={subItem.href}
                          target={item.target}
                          className="text-muted-foreground text-sm"
                        >
                          {subItem.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className=" px-6 py-2">
          <p className="text-sm text-muted-foreground text-center">
            Copyright © {new Date().getFullYear()} AD Tax
          </p>
        </div>
      </div>
    </footer>
  );
}
