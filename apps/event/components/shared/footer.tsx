"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Github, MessageCircle, MapPinIcon, MailIcon, PhoneIcon, ChevronUp } from "lucide-react";

import { footerLinks } from "@/constants/footer-links";
import { footerContact, footerSocials } from "@/constants/footer-links";

export function Footer() {
  return (
    <footer className="w-full">
      {/* ── Main content area ── */}
      <div className="bg-white px-6 pt-12 pb-0">
        <div className="max-w-[80rem] mx-auto flex flex-col items-center gap-4">

          {/* Logo */}
          <Link prefetch={false} href="/">
            <Image
              unoptimized={true}
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNn0OGrydWE5botg386TuMpDnq4RSdw0xzfXZN"
              alt="logo"
              width={100}
              height={100}
              className="w-auto h-18"
            />
          </Link>

          {/* Tagline */}
          <p className="text-sm text-muted-foreground text-center max-w-xl">
            We are a trusted agency providing secure and efficient ticket
            booking for concerts, sports, and events.
          </p>

          {/* Three-column link + contact row */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-10 mt-8 pb-8">

            {/* Dynamic link columns */}
            {footerLinks.map((item) => (
              <div key={item.title}>
                <p className="text-base font-semibold mb-3">{item.title}</p>
                <div className="flex flex-col gap-2">
                  {item.items.map((subItem) => (
                    <Link
                      prefetch={false}
                      key={subItem.title}
                      href={subItem.href}
                      target={item.target}
                      className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                    >
                      {subItem.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Contact Info column */}
            <div>
              <p className="text-base font-semibold mb-3">Contact Info</p>
              <div className="flex flex-col gap-3">
                <div className="flex gap-2 items-start">
                  <MapPinIcon className="size-4 text-[#f5a623] mt-0.5 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    {footerContact.address}
                  </p>
                </div>

                <div className="flex gap-2 items-center">
                  <MailIcon className="size-4 text-[#f5a623] shrink-0" />
                  <Link prefetch={false} href={`mailto:${footerContact.email}`}>
                    <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {footerContact.email}
                    </p>
                  </Link>
                </div>

                <div className="flex gap-2 items-center">
                  <PhoneIcon className="size-4 text-[#f5a623] shrink-0" />
                  <div className="flex gap-1 flex-wrap">
                    <Link prefetch={false} href={`tel:${footerContact.phone1.href}`}>
                      <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {footerContact.phone1.label}
                      </p>
                    </Link>
                    <p className="text-sm text-muted-foreground">/</p>
                    <Link prefetch={false} href={`tel:${footerContact.phone2.href}`}>
                      <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {footerContact.phone2.label}
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Wave SVG divider ── */}
      <div className="w-full overflow-hidden leading-[0] bg-white">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full block"
        >
          {/* Back wave – lightest */}
          <path
            d="M0,60 C240,110 480,10 720,60 C960,110 1200,10 1440,60 L1440,120 L0,120 Z"
            fill="#9db8d9"
            opacity="0.4"
          />
          {/* Mid wave */}
          <path
            d="M0,75 C200,30 400,100 600,65 C800,30 1000,95 1200,65 C1300,50 1380,70 1440,75 L1440,120 L0,120 Z"
            fill="#4a6fa5"
            opacity="0.6"
          />
          {/* Front wave – darkest */}
          <path
            d="M0,90 C180,55 360,105 540,85 C720,65 900,105 1080,85 C1260,65 1380,95 1440,90 L1440,120 L0,120 Z"
            fill="#1e2a6e"
          />
        </svg>
      </div>

      {/* ── Dark bottom bar ── */}
      <div className="bg-[#1e2a6e] px-6 py-4 -mt-[2px]">
        <div className="max-w-[80rem] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-sm text-white/70">
            © {new Date().getFullYear()}, AD Events
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {footerSocials.map((social) => (
              <Link
                key={social.label}
                prefetch={false}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className=" bg-white rounded-full p-1 text-black hover:text-blue-900 transition-colors"
              >
                <social.icon className="size-4" />
              </Link>
            ))}

            {/* Scroll-to-top */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="ml-2 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white transition-colors"
            >
              <ChevronUp className="size-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}