import React from "react";
import Link from "next/link";
import Image from "next/image";

import { homeFooterLinks } from "@/constants/home/home-footer-links";

export function HomeFooter() {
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
            A multi-service agency providing smart, reliable solutions tailored
            to your life and business. Our goal is to simplify your
            journey—whether it’s across borders or through digital
            transformation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-20 justify-start md:justify-end">
          {homeFooterLinks.map((item) => {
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
          Copyright © {new Date().getFullYear()} AD Express Services
        </p>
      </div>
    </footer>
  );
}
