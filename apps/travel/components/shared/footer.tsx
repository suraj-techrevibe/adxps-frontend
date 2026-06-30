"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";

import { footerLinks } from "@/constants/footer-links";

// Types─

interface ContactItemProps {
  icon: React.ReactNode;
  children: React.ReactNode;
}

// Amber circle icon wrapper

function ContactIcon({ icon }: { icon: React.ReactNode }): React.ReactElement {
  return (
    <span
      className="flex items-center justify-center flex-shrink-0 rounded-full"
      style={{
        width: "40px",
        height: "40px",
        background: "#F5A623",
      }}
    >
      {icon}
    </span>
  );
}

// Contact row

function ContactItem({ icon, children }: ContactItemProps): React.ReactElement {
  return (
    <div className="flex items-center gap-3">
      <ContactIcon icon={icon} />
      <div style={{ color: "#5A4A3A", fontSize: "0.9rem" }}>{children}</div>
    </div>
  );
}

// Footer

export function Footer(): React.ReactElement {
  const [email, setEmail] = useState<string>("");

  const handleSubscribe = (): void => {
    // hook up to your newsletter API
    setEmail("");
  };

  const iconProps = {
    size: 18,
    color: "#ffffff",
    strokeWidth: 2,
  };

  return (
    <footer
      className="w-full"
      style={{ background: "#FDE8CC" }}
    >
      {/* ── Main body ── */}
      <div className="w-full max-w-[80rem] mx-auto pt-14 pb-12 px-4 md:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* ── LEFT: brand + contact ── */}
          <div className="flex flex-col gap-5 flex-shrink-0" style={{ maxWidth: "380px" }}>
            {/* Logo */}
            <Link prefetch={false} href="/">
              <Image
                unoptimized
                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNLrzKMJ9c9esV7rxhb30JdIvutYKFjf5wqTaR"
                alt="AD Travels logo"
                width={120}
                height={80}
                className="w-auto h-16 object-contain"
              />
            </Link>

            {/* Description */}
            <p style={{ color: "#5A4A3A", fontSize: "0.95rem", lineHeight: 1.7 }}>
              We are a travel agency dedicated to providing seamless booking
              services and personalized travel experiences tailored to your
              needs and destinations.
            </p>

            {/* Contact rows */}
            <div className="flex flex-col gap-4 mt-1">
              <ContactItem icon={<MapPinIcon {...iconProps} />}>
                Level 1, 154 Marsden Street, Parramatta 2150 NSW
              </ContactItem>

              <ContactItem icon={<PhoneIcon {...iconProps} />}>
                <div className="flex gap-1 flex-wrap">
                  <Link prefetch={false} href="tel:+61290598258" className="hover:underline">
                    (02) 9059 8258
                  </Link>
                  <span>/</span>
                  <Link prefetch={false} href="tel:+61451618045" className="hover:underline">
                    +61 451 618 045
                  </Link>
                </div>
              </ContactItem>

              <ContactItem icon={<MailIcon {...iconProps} />}>
                <Link
                  prefetch={false}
                  href="mailto:travel@adxps.com.au"
                  className="hover:underline"
                >
                  travel@adxps.com.au
                </Link>
              </ContactItem>
            </div>
          </div>

          {/* ── RIGHT: newsletter + link columns ── */}
          <div className="flex-1 flex flex-col gap-10">

            {/* Newsletter */}
            <div>
              <h2
                className="font-extrabold text-center md:text-right mb-4 md:mb-6"
                style={{ color: "#1a1a1a", fontSize: "clamp(1.5rem, 4vw, 2.25rem)", lineHeight: 1.15 }}
              >
                Get Updated The Our<br />Latest Newsletter
              </h2>

              {/* Input row */}
              <div
                className="flex items-center w-full max-w-[641px] md:ml-auto"
                style={{
                  background: "#ffffff",
                  borderRadius: "57px",
                  border: "1px solid #e5d5c0",
                  padding: "4px 4px 4px 16px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  minHeight: "56px",
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Enter your email"
                  className="flex-1 outline-none bg-transparent text-sm"
                  style={{ color: "#5A4A3A", minWidth: 0, fontSize: "1rem" }}
                />
                <button
                  onClick={handleSubscribe}
                  className="flex-shrink-0 font-semibold text-white transition-opacity hover:opacity-90"
                  style={{
                    background: "#F5A623",
                    borderRadius: "57px",
                    padding: "12px 16px",
                    fontSize: "0.85rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 w-full gap-6 pl-4 md:pl-0 md:ml-auto md:max-w-[641px]">
              {footerLinks.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <p
                    className="font-semibold"
                    style={{ color: "#1a1a1a", fontSize: "1rem" }}
                  >
                    {group.title}
                  </p>
                  <div className="flex flex-col gap-3">
                    {group.items.map((item) => (
                      <Link
                        prefetch={false}
                        key={item.title}
                        href={item.href}
                        target={group.target}
                        className="hover:underline transition-colors"
                        style={{ color: "#7A6A58", fontSize: "0.9rem" }}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div
        className="w-full px-10 py-4"
        style={{ borderTop: "1px solid rgba(180,140,100,0.3)" }}
      >
        <p
          className="text-center text-sm"
          style={{ color: "#7A6A58" }}
        >
          © {new Date().getFullYear()} AD Travel All rights reserved.
        </p>
      </div>
    </footer>
  );
}