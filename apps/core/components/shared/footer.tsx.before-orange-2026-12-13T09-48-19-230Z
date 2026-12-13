import React from "react";
import Link from "next/link";
import Image from "next/image";

import { socialLinks } from "@/constants/social-links";

import { Separator } from "@workspace/ui/components/separator";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function Footer() {
  return (
    <footer id="footer" className="w-full border-t border-border">
      <div className="max-w-[80rem] mx-auto px-6 pt-12 pb-6 flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-2.5 items-center">
            <Link href="/" prefetch={false} className="flex gap-2">
              <Image
                unoptimized={true}
                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
                alt="logo"
                width={100}
                height={100}
                className="w-8 h-auto"
              />

              <h3 className="font-display font-bold text-xl">AD Express Services</h3>
            </Link>

            <p className="text-sm font-semibold">+61 (02) 9059 8258</p>

            <p className="text-sm font-semibold">
              154 Marsden, Parramatta, NSW
            </p>

            {/* <Link
              href="#header"
              prefetch={false}
              className="hidden lg:block lg:justify-self-end"
            >
              <div className="size-8 border rounded-full flex justify-center items-center">
                <ArrowUpIcon className="size-5" />
              </div>
            </Link> */}

            <div className="flex items-center gap-2 justify-self-start lg:justify-self-end">
              {socialLinks
                .filter((i) => i.placement.includes("footer"))
                .map((item) => {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      prefetch={false}
                    >
                      <item.icon className="size-4" />
                    </Link>
                  );
                })}
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-2.5 items-center">
            <p className="text-sm font-semibold">
              Copyright © {new Date().getFullYear()} AD Express Services. All rights reserved.
            </p>

            <Link href="/terms-of-service" prefetch={false}>
              <p className="text-sm font-semibold hover:underline">
                Terms of Service
              </p>
            </Link>

            <Link href="/privacy-policy" prefetch={false}>
              <p className="text-sm font-semibold hover:underline">
                Privacy Policy
              </p>
            </Link>

            <Link
              href="/ad-coins-policy"
              prefetch={false}
              className="lg:justify-self-end"
            >
              <p className="text-sm font-semibold hover:underline">
                AD Coins Policy
              </p>
            </Link>
          </div>
        </div>

        <RevealWrapper>
          <div className="relative">
            <Image
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNCrMUJRI9MmkE7pJoV0dWzayZvCGhKLsUtDbP"
              alt="footer-text-1"
              width={640}
              height={100}
              className="w-full h-auto hidden sm:block pointer-events-none"
            />
            <Image
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNO9q6ACfPUiyQshlYE3x7GCIaRM9nwJcVLkBD"
              alt="footer-text-2"
              width={640}
              height={100}
              className="w-full h-auto block sm:hidden pointer-events-none"
            />

            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-background/85 to-transparent" />
          </div>
        </RevealWrapper>
      </div>
    </footer>
  );
}
