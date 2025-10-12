import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { travelFooterLinks } from "@/constants/travel/travel-footer-links";

export function TravelFooter() {
  return (
    <footer className="w-full max-w-[80rem] mx-auto">
      <div className="border-t border-border px-6 py-6 flex flex-col lg:flex-row justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Link prefetch={false} href="/travel">
            <Image
              unoptimized={true}
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNLrzKMJ9c9esV7rxhb30JdIvutYKFjf5wqTaR"
              alt="logo"
              width={100}
              height={100}
              className="w-auto h-18"
            />
          </Link>

          <p className="text-sm text-muted-foreground max-w-[480px]">
            We are a travel agency dedicated to providing seamless booking
            services and personalized travel experiences tailored to your needs
            and destinations.
          </p>

          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
              <MapPinIcon className="size-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Level 1, 154 Marsden street, Parramatta 2150 NSW
              </p>
            </div>

            <div className="flex gap-2 items-center">
              <MailIcon className="size-4 text-muted-foreground" />
              <Link prefetch={false} href="mailto:travel@adxps.com.au">
                <p className="text-sm text-muted-foreground">
                  travel@adxps.com.au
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
          {travelFooterLinks.map((item) => {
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

      <div className="border-t border-border px-6 py-2">
        <p className="text-sm text-muted-foreground text-center">
          Copyright © {new Date().getFullYear()} AD Travel
        </p>
      </div>
    </footer>
  );
}
