"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPinIcon, MailIcon, PhoneIcon, ChevronUp } from "lucide-react";

import { footerLinks } from "@/constants/footer-links";
import { footerContact, footerSocials } from "@/constants/footer-links";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/60 bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link prefetch={false} href="/">
              <Image
                unoptimized={true}
                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNn0OGrydWE5botg386TuMpDnq4RSdw0xzfXZN"
                alt="AD Events"
                width={100}
                height={100}
                className="h-14 w-auto"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              We are a trusted agency providing secure and efficient ticket
              booking for concerts, sports, and events.
            </p>
            <div className="flex items-center gap-2">
              {footerSocials.map((social) => (
                <Link
                  key={social.label}
                  prefetch={false}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-8 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-primary"
                >
                  <social.icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((item) => (
            <div key={item.title}>
              <p className="mb-3 text-sm font-semibold text-foreground">{item.title}</p>
              <div className="flex flex-col gap-2">
                {item.items.map((subItem) => (
                  <Link
                    prefetch={false}
                    key={subItem.title}
                    href={subItem.href}
                    target={item.target}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {subItem.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Contact */}
          <div>
            <p className="mb-3 text-sm font-semibold text-foreground">Contact Info</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">{footerContact.address}</p>
              </div>
              <div className="flex items-center gap-2">
                <MailIcon className="size-4 shrink-0 text-primary" />
                <Link
                  prefetch={false}
                  href={`mailto:${footerContact.email}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {footerContact.email}
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="size-4 shrink-0 text-primary" />
                <Link
                  prefetch={false}
                  href={`tel:${footerContact.phone1.href}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {footerContact.phone1.label}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AD Events. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="rounded-full border border-border p-2 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-white"
          >
            <ChevronUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}