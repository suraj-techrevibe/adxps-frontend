import React from "react";
import Link from "next/link";

import { taxReturnFooterLinks } from "@/constants/tax-return/tax-return-footer-links";

export function TaxReturnFooter() {
  return (
    <footer className="w-full max-w-[80rem] mx-auto">
      <div className="border-t border-border px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-black">ADTAX</h3>
          <p className="text-sm text-muted-foreground">
            We are a trusted tax-return agency dedicated to providing accurate,
            reliable, and personalized tax services for individuals and
            businesses.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-20 justify-start md:justify-end">
          {taxReturnFooterLinks.map((item) => {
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
