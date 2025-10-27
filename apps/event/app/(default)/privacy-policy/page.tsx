import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Privacy Policy - AD Event",
  description:
    "Explore AD Event’s Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          We use your personal data to provide and improve our service. By using
          our service, you agree to the collection and use of information in
          accordance with this Privacy Policy.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Introduction</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Event, operating under AD Express Services, provides secure and
          efficient event ticket booking services to individuals and
          organizations. We are committed to protecting your personal
          information in accordance with the Australian Privacy Principles
          (APPs) under the Privacy Act 1988 (Cth). This Privacy Policy explains
          how AD Event collects, holds, uses, and discloses your personal
          information in connection with our services and website.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Scope</h3>
        <Separator />
        <p className="text-muted-foreground">
          This policy applies to all personal information collected by AD Event
          from customers, event organizers, employees, contractors, and other
          individuals. It governs how we handle information collected in person,
          online, via telephone, email, or through our website:
          https://event.adxps.com.au .
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          3. Personal Information We Collect
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may collect the following types of personal information:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Identity Information: Full name, date of birth, and identification
            details.
          </li>
          <li>Contact Information: Address, phone numbers, and email.</li>
          <li>
            Payment Information: Credit/debit card details, billing address, and
            payment history.
          </li>
          <li>
            Event Preferences: Event categories, booking history, and attendance
            interests.
          </li>
          <li>
            Digital Interaction Information: IP address, cookies, device
            information, and website usage data.
          </li>
          <li>
            Sensitive Information: Accessibility or health-related requirements
            (only where necessary and with your consent).
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. How We Collect Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We collect personal information through various means, including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Directly from you when you create an account, book tickets, or
            communicate with us.
          </li>
          <li>
            From event organizers or promoters when they list events or manage
            bookings.
          </li>
          <li>
            Automatically through our website and online booking system (e.g.,
            via cookies and analytics tools).
          </li>
          <li>
            From third-party payment processors (for transaction verification).
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          5. Why We Collect, Use, Hold and Disclose Your Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We use personal information for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Process event ticket purchases and issue confirmations.</li>
          <li>Manage event registrations and access.</li>
          <li>Communicate about bookings, changes, and event updates.</li>
          <li>Provide customer support and resolve inquiries.</li>
          <li>Improve our services, website, and user experience.</li>
          <li>Comply with legal and regulatory obligations.</li>
        </ul>
        <p className="text-muted-foreground">
          We will not use or share your personal information for other purposes
          without your consent or a lawful reason.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          6. Disclosure of Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may disclose your information to:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Event organizers or promoters (to manage event logistics).</li>
          <li>
            Payment service providers and banks (for transaction processing).
          </li>
          <li>
            IT and support providers (for system management and maintenance).
          </li>
          <li>Government agencies or regulators, if legally required.</li>
          <li>With your express consent, to other parties when necessary.</li>
        </ul>
        <p className="text-muted-foreground">
          All disclosures comply with applicable privacy laws.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Storage and Security</h3>
        <Separator />
        <p className="text-muted-foreground">
          We take reasonable steps to protect your information through:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Secure digital systems with encryption and firewalls.</li>
          <li>Restricted access and confidentiality agreements.</li>
          <li>Secure payment gateways and fraud protection measures.</li>
          <li>Regular cybersecurity assessments and updates.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Access and Correction</h3>
        <Separator />
        <p className="text-muted-foreground">
          You can request access or corrections to your data under APP 12 and 13
          by contacting us via the details provided.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Complaints and Enquiries</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have concerns or complaints about how we handle your personal
          information, please contact us directly. We will respond promptly. If
          you are not satisfied with our response, you may contact the Office of
          the Australian Information Commissioner (OAIC):
        </p>
        <div>
          <p className="text-muted-foreground">
            Website:{" "}
            <Link
              prefetch={false}
              href="https://www.oaic.gov.au"
              target="_blank"
              className="hover:underline"
            >
              https://www.oaic.gov.au
            </Link>
          </p>
          <p className="text-muted-foreground">
            Phone:{" "}
            <Link
              prefetch={false}
              href="tel:1300363992"
              className="hover:underline"
            >
              1300 363 992
            </Link>
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Cross-Border Disclosure</h3>
        <Separator />
        <p className="text-muted-foreground">
          We generally do not send personal information overseas. If
          cross-border transfer becomes necessary (e.g., cloud storage or
          third-party service providers), we will take reasonable steps to
          ensure compliance with APP 8.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Anonymity and Pseudonymity</h3>
        <Separator />
        <p className="text-muted-foreground">
          Where lawful and practicable, you may interact with us anonymously or
          using a pseudonym. However, full identity details may be required to
          process bookings and verify tickets.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Updates to This Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may update this Privacy Policy from time to time. The most current
          version will always be available at&nbsp;
          <Link
            prefetch={false}
            href="https://event.adxps.com.au/privacy-policy"
            className="hover:underline break-all"
          >
            https://event.adxps.com.au/privacy-policy
          </Link>
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">13. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions regarding this Privacy Policy or how we
          manage your personal information, please contact us:
        </p>
        <ul className="space-y-1 text-muted-foreground">
          <li>
            Phone:&nbsp;
            <Link
              prefetch={false}
              href="tel:0290598258"
              className="hover:underline"
            >
              (02) 9059 8258
            </Link>
          </li>
          <li>
            Mobile:&nbsp;
            <Link
              prefetch={false}
              href="tel:+61451618045"
              className="hover:underline"
            >
              +61 451 618 045
            </Link>
          </li>
          <li>
            Email:&nbsp;
            <Link
              prefetch={false}
              href="mailto:events@adxps.com.au"
              className="hover:underline"
            >
              events@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
