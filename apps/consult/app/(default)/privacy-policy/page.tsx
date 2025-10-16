import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Privacy Policy - AD Consult",
  description:
    "Explore AD Consult’s Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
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
          At AD Consult Services (trading as AD Consult), we value your privacy
          and are committed to protecting your personal information in
          accordance with the Privacy Act 1988 (Cth) and other relevant laws.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          2. What Personal Information We Collect
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may collect the following types of personal information:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Identity Information: full name, date of birth, gender and
            identification documents.
          </li>
          <li>Contact Information: address, phone numbers, and email.</li>
          <li>Education records (transcripts, certificates)</li>
          <li>Employment and financial history</li>
          <li>Sensitive information with your consent</li>
          <li>
            Digital Interaction Information: IP address, cookies, website usage.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          3. How We Collect Your Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We collect personal information through various means, including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            When you fill out our contact forms, book consultations, or request
            services
          </li>
          <li>Through phone, email, or in-person conversations</li>
          <li>Via social media (e.g., Facebook, Instagram, TikTok)</li>
          <li>Through our partners or affiliates (with your permission)</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. Why We Collect & Use Your Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We use personal information for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Deliver services you requested (e.g., visa, education, or migration
            advice)
          </li>
          <li>Contact you about your enquiries or service updates</li>
          <li>
            Process applications or lodge documents with government or
            educational bodies
          </li>
          <li>Improve our services, marketing, and website performance</li>
          <li>Send marketing or promotional material (with opt-out option)</li>
          <li>Comply with legal obligations and resolve disputes</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          5. Disclosure of Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may share your information with:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Australian Government agencies (e.g., Department of Home Affairs)
          </li>
          <li>
            Educational institutions, testing bodies, or migration professionals
          </li>
          <li>Our employees, partners, or consultants</li>
          <li>IT service providers and marketing platforms</li>
          <li>Related businesses or affiliates</li>
          <li>
            Overseas partners in countries like Nepal and others where
            necessary.
          </li>
        </ul>
        <p className="text-muted-foreground">
          We ensure these parties are bound by confidentiality obligations or
          privacy standards.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Overseas Disclosure</h3>
        <Separator />
        <p className="text-muted-foreground">
          Some of your information may be transferred overseas for service
          delivery. We take reasonable steps to ensure these overseas recipients
          do not breach Australian privacy laws in handling your data.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          7. Security of Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We protect your information through security measures including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Firewalls and anti-virus systems</li>
          <li>Secure storage (digital and physical)</li>
          <li>Access restrictions for authorized personnel only</li>
        </ul>
        <p className="text-muted-foreground">
          However, no system is entirely secure. You provide information at your
          own risk.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Access and Correction</h3>
        <Separator />
        <p className="text-muted-foreground">
          You have the right to access or correct your personal information by
          contacting us. We may require proof of identity. If we cannot fulfil
          your request, we will explain why.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Marketing and Opt-Out</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may send you updates via email, SMS, or social media. You can
          unsubscribe at any time by:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Clicking the unsubscribe link in our emails</li>
          <li>Emailing us at: consult@adxps.com.au</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Cookies and Website Tracking</h3>
        <Separator />
        <p className="text-muted-foreground">
          Our website may use cookies to enhance user experience. Cookies help
          us:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Remember your preferences</li>
          <li>Track usage statistics</li>
          <li>Improve site performance</li>
        </ul>
        <p className="text-muted-foreground">
          You can disable cookies in your browser settings, but this may limit
          functionality.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Third-Party Websites</h3>
        <Separator />
        <p className="text-muted-foreground">
          Our website may link to other websites we do not control. We are not
          responsible for their privacy practices and recommend reviewing their
          privacy policies.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Complaints and Contact</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you believe we&apos;ve breached your privacy rights, please contact
          us directly. Include:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Your name and contact details</li>
          <li>Details of the complaint</li>
        </ul>
        <p className="text-muted-foreground">
          We&apos;ll respond within a reasonable timeframe.
        </p>
        <p className="text-muted-foreground">
          If you&apos;re unsatisfied with our response, you may contact the
          Office of the Australian Information Commissioner (OAIC) via&nbsp;
          <Link
            prefetch={false}
            href="https://www.oaic.gov.au"
            target="_blank"
            className="hover:underline"
          >
            www.oaic.gov.au
          </Link>
          .
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">13. Contact Us</h3>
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
              href="mailto:consult@adxps.com.au"
              className="hover:underline"
            >
              consult@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
