import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Terms of Service - AD Tax",
  description:
    "Review the Terms of Service for AD Tax to learn about our service agreements, user responsibilities, and legal protections.",
};

export default function TermsOfServicePage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Our terms of service outline the rules and guidelines for using AD
          Tax. By accessing or using our platform, you agree to comply with
          these terms, which govern your relationship with us and ensure a safe
          and fair experience for all users.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Use of the Website</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD TAX, operating under AD Express Services, provides reliable and
          client-focused tax services to individuals and businesses. AD TAX
          works in partnership with Expert Business and Tax Advisory (EBTA), a
          registered Australian Tax Agent (Tax Agent Registration No. 25220559)
          and CPA Public Practice, to deliver professional taxation and advisory
          services. We are committed to protecting your personal information in
          accordance with the Australian Privacy Principles (APPs) under the
          Privacy Act 1988 (Cth). This Privacy Policy explains how AD TAX
          collects, holds, uses, and discloses your personal information.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Personal Information & Privacy</h3>
        <Separator />
        <p className="text-muted-foreground">
          When using our services, you may be required to provide personal
          information. We handle all personal information in accordance with the
          Australian Privacy Principles and our Privacy Policy. You are
          responsible for ensuring the accuracy of the information you provide.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. Intellectual Property</h3>
        <Separator />
        <p className="text-muted-foreground">
          All content on this site (including logos, text, graphics, and layout)
          is the property of AD TAX or our partners. You may not reproduce,
          distribute, or exploit our content without written permission.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">4. Disclaimer of Liability</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD TAX makes no warranties regarding the operation or availability of
          the website or the accuracy of content. We are not liable for any
          direct or indirect damages resulting from the use or inability to use
          this site or our services.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Third-Party Links</h3>
        <Separator />
        <p className="text-muted-foreground">
          Our website may contain links to external websites for your
          convenience, including the website of our partner, Expert Business and
          Tax Advisory (EBTA) (ebta.com.au), a registered Australian Tax Agent
          (Tax Agent Registration No. 25220559). While we work in partnership
          with EBTA to provide taxation and advisory services, each website
          maintains its own terms, privacy practices, and policies. We do not
          control or endorse the content of any third-party websites and are not
          responsible for their privacy practices, security, or content. We
          encourage you to review the privacy policy and terms of use of any
          external website you visit.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Data Security</h3>
        <Separator />
        <p className="text-muted-foreground">
          We take reasonable steps to protect your personal data using
          encryption, secure servers, and internal procedures. However, we
          cannot guarantee 100% security when transmitting data over the
          internet.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Service Availability</h3>
        <Separator />
        <p className="text-muted-foreground">
          Tax services are subject to eligibility and compliance requirements
          under Australian law. We reserve the right to refuse service where
          necessary (e.g., due to non-compliance or legal constraints).
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Service Fee Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          Once AD TAX has completed the preparation of your tax return, a
          service fee will apply even if you choose not to proceed with lodging
          through us. In such cases, 60% of the agreed service fee shall remain
          payable.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Changes to These Terms</h3>
        <Separator />
        <p className="text-muted-foreground">
          We reserve the right to update these terms of services at any time
          without prior notice. By continuing to use this site after any changes
          are made, you agree to be bound by the revised terms of services.
        </p>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions regarding these terms of services, please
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
              href="mailto:tax@adxps.com.au"
              className="hover:underline"
            >
              tax@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
