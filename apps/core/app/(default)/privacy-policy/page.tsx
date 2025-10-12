import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Privacy Policy - AD Express Services",
  description:
    "Explore AD Express Services’ Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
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
        <h3 className="text-xl font-bold">1. Who We Are</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Express operates a group of Australian businesses and websites
          under the primary domain adxps.com.au, including:
        </p>
        <div className="border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-muted-foreground">
                  Core brands (controllers)
                </TableHead>
                <TableHead className="text-muted-foreground">
                  Trading names
                </TableHead>
                <TableHead className="text-muted-foreground">
                  Key activities
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="text-muted-foreground">
                <TableCell>AD Travels and Tours</TableCell>
                <TableCell>AD Travels</TableCell>
                <TableCell>Travel agency, ticketing, tours</TableCell>
              </TableRow>
              <TableRow className="text-muted-foreground">
                <TableCell>AD Consult Services</TableCell>
                <TableCell>AD Consult</TableCell>
                <TableCell>Education, migration & career advice</TableCell>
              </TableRow>
              <TableRow className="text-muted-foreground">
                <TableCell>AD Taxation</TableCell>
                <TableCell>AD Tax</TableCell>
                <TableCell>Tax return preparation & bookkeeping</TableCell>
              </TableRow>
              <TableRow className="text-muted-foreground">
                <TableCell>AD Entertainments</TableCell>
                <TableCell>AD Events</TableCell>
                <TableCell>Event management & media production</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <p className="text-muted-foreground">
          We also partner with AD Remit, TechRevibe Solutions, Global Consult
          Parramatta, Delighted Tours & Travels, Expert Business & Taxation
          Advisory and English Firm Parramatta (collectively &apos;Partner
          Businesses&apos;).
        </p>
        <p className="text-muted-foreground">
          All references to &apos;Services&apos; in this policy include any
          product, consultation, booking, event or digital content delivered by
          the brands or Partner Businesses through{" "}
          <Link
            prefetch={false}
            href="https://www.adxps.com.au"
            className="hover:underline"
          >
            adxps.com.au
          </Link>
          .
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          2. The Personal Information We Collect
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may collect the following personal information depending on your
          use of our services:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Identity & contact</li>
          <li>Travel documents</li>
          <li>Financial & tax</li>
          <li>Remittance / AML-CTF data</li>
          <li>Education & employment</li>
          <li>Event & media</li>
          <li>Technical</li>
          <li>
            Sensitive information (with consent or where permitted by law).
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. How We Collect It</h3>
        <Separator />
        <p className="text-muted-foreground">We collect information through:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Online forms and bookings</li>
          <li>Phone, email, chat, social media</li>
          <li>In-person visits</li>
          <li>Third-party referrals</li>
          <li>Public records and verification services</li>
          <li>Website analytics</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. Why We Collect & Use Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">We use your data to:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Provide and manage bookings and consultations</li>
          <li>Verify identity and comply with laws</li>
          <li>Process payments and prevent fraud</li>
          <li>Conduct marketing (with opt-out)</li>
          <li>Improve website performance</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Disclosure To Third Parties</h3>
        <Separator />
        <p className="text-muted-foreground">
          We share information with service providers, government bodies,
          Partner Businesses, payment processors, IT vendors, advisers, and
          legal entities as required. We do not sell or rent personal data.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Overseas Transfers</h3>
        <Separator />
        <p className="text-muted-foreground">
          Some data may be processed in countries including Nepal, New Zealand,
          Singapore, the US, and EU. We use legal and security measures to
          ensure compliance.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Direct Marketing & Analytics</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may send you relevant marketing with an opt-out option. Analytics
          tools like Google Analytics and Meta Pixels are used.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Data Security & Retention</h3>
        <Separator />
        <p className="text-muted-foreground">
          We use encryption, secure storage, and staff training. Retention
          periods vary:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Tax files: 7 years</li>
          <li>Travel records: 3 years</li>
          <li>Remittance: 7 years</li>
          <li>Event media: 2 years or upon request</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          9. Access, Correction & Portability
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          You can request access or correction of your data by emailing
          info@adxps.com.au. We respond within 30 days.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Complaints Handling</h3>
        <Separator />
        <p className="text-muted-foreground">
          For any inquiries or concerns, please contact us at{" "}
          <Link
            prefetch={false}
            href="mailto:info@adxps.com.au"
            className="hover:underline break-all"
          >
            info@adxps.com.au
          </Link>{" "}
          or reach out to our office directly. If your matter remains
          unresolved, you may escalate it to the Office of the Australian
          Information Commissioner (OAIC) by visiting{" "}
          <Link
            prefetch={false}
            href="https://oaic.gov.au"
            target="_blank"
            className="hover:underline"
          >
            oaic.gov.au
          </Link>
          .
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Children&apos;s Information</h3>
        <Separator />
        <p className="text-muted-foreground">
          We require parental consent to collect data from children under 15.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Changes To This Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          We review this policy annually. Updates are published on&nbsp;
          <Link
            prefetch={false}
            href="https://www.adxps.com.au/privacy-policy"
            className="break-all hover:underline"
          >
            adxps.com.au/privacy-policy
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
              href="mailto:info@adxps.com.au"
              className="hover:underline"
            >
              info@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
