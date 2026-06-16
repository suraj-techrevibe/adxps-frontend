import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { footerLinks } from "@/constants/footer-links";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Tiktok: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  ),
  Whatsapp: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  ),
};

export function Footer() {
  return (
    <footer className="w-full relative md:mt-10">
      {/* Decorative background SVGs — clipped to footer bounds only */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none max-w-[90rem] mx-auto">
        <img
          src="/icons/footer.svg"
          alt=""
          className="absolute top-1/2 -translate-y-1/3 -left-1 w-[560px] sm:w-[820px] opacity-80 hidden sm:block z-0 max-w-none"
        />
        <img
          src="/icons/footer.svg"
          alt=""
          className="absolute top-1/4 -translate-y-1/2 -right-1 w-[560px] sm:w-[820px] opacity-80 hidden sm:block transform rotate-180 z-0 max-w-none"
        />
      </div>

      <div className="relative z-10 max-w-[80rem] mx-auto">
        {/* Top divider */}
        <div className="mx-4 sm:mx-6 h-px bg-[#E8D9C0]" />

        {/* Main content — grid: brand takes ~2 cols, links share the rest */}
        <div className="px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8">

          {/* Brand + contact info */}
          <div className="flex flex-col gap-4">
            <Link prefetch={false} href="/">
              <Image
                unoptimized
                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK"
                alt="AD Tax logo"
                width={100}
                height={100}
                className="w-auto h-16"
              />
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed">
              We are a trusted tax-return agency dedicated to providing accurate,
              reliable, and personalized tax services for individuals and businesses.
            </p>

            <div className="flex flex-col gap-2.5">
              <div className="flex gap-2 items-start">
                <MapPinIcon className="size-4 text-[#F5A623] mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Level 6/315-321 Pitt St, Sydney NSW 2000
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <MailIcon className="size-4 text-[#F5A623] shrink-0" />
                <Link prefetch={false} href="mailto:tax@adxps.com.au" className="text-sm text-muted-foreground hover:text-[#F5A623] transition-colors">
                  tax@adxps.com.au
                </Link>
              </div>
              <div className="flex gap-2 items-center">
                <PhoneIcon className="size-4 text-[#F5A623] shrink-0" />
                <div className="flex gap-1 flex-wrap">
                  <Link prefetch={false} href="tel:+61290598258" className="text-sm text-muted-foreground hover:text-[#F5A623] transition-colors">
                    (02) 9059 8258
                  </Link>
                  <span className="text-sm text-muted-foreground">/</span>
                  <Link prefetch={false} href="tel:+61451618045" className="text-sm text-muted-foreground hover:text-[#F5A623] transition-colors">
                    +61 451 618 045
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="flex flex-row flex-wrap gap-8 sm:gap-12 lg:justify-end">
            {footerLinks.map((section) => (
              <div key={section.title} className="min-w-[100px]">
                <p className="text-sm font-semibold text-[#2A2662] mb-3 tracking-wide uppercase">
                  {section.title}
                </p>
                <div className="flex flex-col gap-2.5">
                  {section.items.map((item) => (
                    <Link
                      prefetch={false}
                      key={item.title}
                      href={item.href}
                      target={section.target}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#F5A623] transition-colors group"
                    >
                      {section.title === "Social" && SOCIAL_ICONS[item.title] && (
                        <span className="text-muted-foreground group-hover:text-[#F5A623] transition-colors">
                          {SOCIAL_ICONS[item.title]}
                        </span>
                      )}
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mx-4 sm:mx-6 h-px bg-[#E8D9C0]" />
        <div className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 w-full">
          <p className="text-xs text-muted-foreground">
            Copyright © {new Date().getFullYear()} AD Tax. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link prefetch={false} href="/privacy-policy" className="text-xs text-muted-foreground hover:text-[#F5A623] transition-colors">
              Privacy Policy
            </Link>
            <Link prefetch={false} href="/terms-of-service" className="text-xs text-muted-foreground hover:text-[#F5A623] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
