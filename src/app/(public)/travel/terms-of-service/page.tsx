import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Terms of Service | AD Travel",
};

export default function TravelTermsOfServicePage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Our terms of service outline the rules and guidelines for using AD
          Travel & Tours. By accessing or using our platform, you agree to
          comply with these terms, which govern your relationship with us and
          ensure a safe and fair experience for all users.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions regarding these privacy polices, please
          contact us:
        </p>
        <ul className="space-y-1 text-muted-foreground">
          <li>
            Phone:{" "}
            <Link href="tel:0290598258" className="hover:underline">
              (02) 9059 8258
            </Link>
          </li>
          <li>
            Mobile:{" "}
            <Link href="tel:+61451618045" className="hover:underline">
              +61 451 618 045
            </Link>
          </li>
          <li>
            Email:{" "}
            <Link href="mailto:travel@adxps.com.au" className="hover:underline">
              tax@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
