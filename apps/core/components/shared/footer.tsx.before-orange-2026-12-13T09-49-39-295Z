import React from "react";
import Link from "next/link";
import Image from "next/image";

import { socialLinks } from "@/constants/social-links";
import { Separator } from "@workspace/ui/components/separator";

const logoUrl = "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg";

export function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden border-t border-[#f2d4b6] bg-[#fff2e2] text-[#3c2b20]">
      <div className="pointer-events-none absolute -bottom-40 left-0 h-64 w-full rounded-[50%] bg-gradient-to-r from-[#ffc36f]/50 via-[#ffe1bd]/50 to-[#f28a38]/25" />
      <div className="relative mx-auto flex max-w-[80rem] flex-col gap-8 px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <Link href="/" prefetch={false} className="inline-flex items-center gap-3">
              <Image unoptimized src={logoUrl} alt="AD Express Services logo" width={120} height={80} className="h-12 w-auto object-contain" />
              <span className="font-display text-xl font-extrabold tracking-tight">AD Express Services</span>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-[#785d49]">
              Connecting communities. Empowering dreams. Delivering solutions.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#b64e16]">Explore</h3>
            <nav className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm font-medium text-[#6b4d39]">
              <Link href="/" className="hover:text-[#d65f1a]">Home</Link>
              <Link href="/#service-section" className="hover:text-[#d65f1a]">Our Services</Link>
              <Link href="/team" className="hover:text-[#d65f1a]">About Us</Link>
              <Link href="/careers" className="hover:text-[#d65f1a]">Careers</Link>
              <Link href="/faqs" className="hover:text-[#d65f1a]">FAQs</Link>
              <Link href="/contact" className="hover:text-[#d65f1a]">Contact</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#b64e16]">Get in touch</h3>
            <p className="text-sm font-semibold text-[#4a3527]">+61 (02) 9059 8258</p>
            <p className="text-sm text-[#785d49]">154 Marsden, Parramatta, NSW</p>
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.filter((item) => item.placement.includes("footer")).map((item) => (
                <Link key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" prefetch={false} aria-label={item.id} className="grid size-9 place-items-center rounded-full border border-[#efc79f] bg-white/80 text-[#a94b19] transition hover:-translate-y-0.5 hover:bg-[#ed681d] hover:text-white">
                  <item.icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-[#edc9a7]" />

        <div className="flex flex-col gap-3 text-xs font-medium text-[#8a6d58] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AD Express Services. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/terms-of-service" className="hover:text-[#c65316]">Terms of Service</Link>
            <Link href="/privacy-policy" className="hover:text-[#c65316]">Privacy Policy</Link>
            <Link href="/ad-coins-policy" className="hover:text-[#c65316]">AD Coins Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
