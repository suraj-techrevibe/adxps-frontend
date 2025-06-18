import React from "react";
import Link from "next/link";
import Image from "next/image";

import { taxationFooterLinks } from "@/constants/taxation/taxation-footer-links";

export function TaxationFooter() {
  return (
    <footer className="w-full max-w-[80rem] mx-auto">
      <div className="border-t border-border px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <Link href="/">
            <Image
              src="/images/logos/logo-semi.png"
              alt="logo"
              width={100}
              height={100}
              className="w-24 h-auto"
            />
          </Link>

          <p className="text-sm text-muted-foreground">
            We are a trusted tax-return agency dedicated to providing accurate,
            reliable, and personalized tax services for individuals and
            businesses.
          </p>

          <div>
            <p className="text-sm">Address:</p>
            <p className="text-sm text-muted-foreground">
              Level 6/315-321 Pitt St, Sydney NSW 2000
            </p>
          </div>

          <div>
            <p className="text-sm">Contact:</p>
            <Link href="mailto:tax@adxps.com.au">
              <p className="text-sm text-muted-foreground">tax@adxps.com.au</p>
            </Link>
            <Link href="tel:+61290598258">
              <p className="text-sm text-muted-foreground">+61290598258</p>
            </Link>
            <Link href="tel:+61451618045">
              <p className="text-sm text-muted-foreground">+61451618045</p>
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-20 justify-start md:justify-end">
          {taxationFooterLinks.map((item) => {
            return (
              <div key={item.title}>
                <p className="text-base font-semibold">{item.title}</p>
                <div className="flex flex-col gap-2 mt-2">
                  {item.items.map((subItem) => {
                    return (
                      <Link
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
          Copyright © {new Date().getFullYear()} AD Tax
        </p>
      </div>
    </footer>
  );
}
