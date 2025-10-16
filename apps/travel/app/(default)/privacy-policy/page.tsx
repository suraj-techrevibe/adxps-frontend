import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Privacy Policy | AD Travel",
  description:
    "Explore AD Travel’s Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          We use your personal data to provide and improve the service. By using
          the service, you agree to the collection and use of information in
          accordance with this privacy policy.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Introduction</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Travel and Tours (&apos;we&apos;, &apos;our&apos;, or
          &apos;us&apos;) is committed to protecting your privacy. This Privacy
          Policy explains how we collect, use, and safeguard your information
          when you visit our website (https://www.adxps.com.au/travel) and
          engage with our travel services. By accessing our website, you agree
          to the collection and use of information in accordance with this
          Privacy Policy.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Information We Collect</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may collect the following types of personal information:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Name, email address, phone number</li>
          <li>Passport and travel-related identification</li>
          <li>Payment and billing information</li>
          <li>Travel preferences and history</li>
          <li>Usage data from our website including cookies and IP address</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. How We Collect Information</h3>
        <Separator />
        <p className="text-muted-foreground">
          We collect personal information through various means, including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Booking forms on our website</li>
          <li>Direct communication with our staffs</li>
          <li>Inquiry forms</li>
          <li>Cookies and analytics tools</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">4. Use of Information</h3>
        <Separator />
        <p className="text-muted-foreground">
          We use personal information for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Process travel bookings</li>
          <li>Respond to inquiries</li>
          <li>Improve customer service</li>
          <li>Send promotional offers (only with your consent)</li>
          <li>Comply with legal obligations.</li>
        </ul>
        <p className="text-muted-foreground">
          We will not use or share your data for other purposes without consent
          or legal obligation.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Disclosure to Third Parties</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may share your information with:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Travel partners and service providers (e.g. airlines, hotels)</li>
          <li>IT and data processing services</li>
          <li>Legal authorities if required by law</li>
        </ul>
        <p className="text-muted-foreground">
          We ensure that all third parties comply with relevant privacy
          standards.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Data Security</h3>
        <Separator />
        <p className="text-muted-foreground">
          We take reasonable steps to protect your personal information from
          misuse, interference, loss, unauthorized access, modification or
          disclosure using secure systems and procedures.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. International Data Transfer</h3>
        <Separator />
        <p className="text-muted-foreground">
          In some cases, your information may be disclosed to travel service
          providers located overseas. We ensure that such providers are subject
          to privacy obligations consistent with Australian standards.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Your Rights</h3>
        <Separator />
        <p className="text-muted-foreground">You have the right to:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Access your personal information</li>
          <li>Request corrections</li>
          <li>Withdraw consent (where applicable)</li>
          <li>Lodge a complaint if you feel your privacy has been violated</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Cookies</h3>
        <Separator />
        <p className="text-muted-foreground">
          We use cookies to enhance your user experience, analyze site usage,
          and assist with our marketing efforts. You can choose to accept or
          decline cookies via your browser settings.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Changes to This Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may update this Privacy Policy from time to time. Changes will be
          posted on our website. Continued use of our website after changes
          indicates your agreement with the updated policy.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions regarding these privacy polices, please
          contact us:
        </p>
        <ul className="space-y-1 text-muted-foreground">
          <li>
            Phone:{" "}
            <Link
              prefetch={false}
              href="tel:0290598258"
              className="hover:underline"
            >
              (02) 9059 8258
            </Link>
          </li>
          <li>
            Mobile:{" "}
            <Link
              prefetch={false}
              href="tel:+61451618045"
              className="hover:underline"
            >
              +61 451 618 045
            </Link>
          </li>
          <li>
            Email:{" "}
            <Link
              prefetch={false}
              href="mailto:travel@adxps.com.au"
              className="hover:underline"
            >
              travel@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
