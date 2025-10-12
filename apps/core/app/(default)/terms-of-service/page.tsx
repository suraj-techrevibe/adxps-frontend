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
  title: "Terms of Service - AD Express Services",
  description:
    "Review the Terms of Service for AD Express Services to learn about our service agreements, user responsibilities, and legal protections.",
};

export default function TermsOfServicePage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Our terms of service outline the rules and guidelines for using AD
          Express Services. By accessing or using our platform, you agree to
          comply with these terms, which govern your relationship with us and
          ensure a safe and fair experience for all users.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Overview</h3>
        <Separator />
        <p className="text-muted-foreground">
          These terms of services govern your access to and use of the services,
          bookings, consultations, and content provided by AD EXPRESS SERVICES
          PTY LTD and its related brands via adxps.com.au or at our physical
          locations. By using our services, you agree to these terms and our
          privacy policy.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Our Brands and Services</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Express operates through the following brands and services:
        </p>
        <div className="border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-muted-foreground">
                  Core brands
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
          We also work with Partner Businesses, including AD Remit, TechRevibe
          Solutions, Global Consult Parramatta, Delighted Tours & Travels,
          Expert Business & Taxation Advisory, and English Firm Parramatta.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. Eligibility</h3>
        <Separator />
        <p className="text-muted-foreground">To use our services, you must:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Be at least 18 years of age (or have guardian consent where
            applicable)
          </li>
          <li>Provide accurate, complete and lawful information</li>
          <li>Not use our services for any illegal or unauthorized purpose</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. Booking, Payment and Cancellations
        </h3>
        <Separator />
        <div className="space-y-3">
          <div className="space-y-2">
            <h4 className="text-base font-semibold">Travel & Tours</h4>
            <ul className="list-disc text-muted-foreground pl-4 space-y-1">
              <li>
                Prices are subject to change based on airline or third-party
                rates.
              </li>
              <li>
                Full payment or a non-refundable deposit may be required to
                confirm bookings.
              </li>
              <li>
                Cancellation fees may apply as per airline and tour operator
                policies.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold">Taxation Services</h4>
            <ul className="list-disc text-muted-foreground pl-4 space-y-1">
              <li>
                All tax return lodgements are subject to ATO verification.
              </li>
              <li>
                Clients are responsible for the accuracy of the financial
                documents they submit.
              </li>
              <li>Refunds are not guaranteed and depend on ATO assessment.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold">Education & Migration</h4>
            <ul className="list-disc text-muted-foreground pl-4 space-y-1">
              <li>
                Visa advice is based on current Australian migration laws and
                regulations, which are subject to change.
              </li>
              <li>
                We are not responsible for decisions made by immigration
                authorities
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-semibold">Events & Media</h4>
            <ul className="list-disc text-muted-foreground pl-4 space-y-1">
              <li>A 50% deposit may be required to secure event services.</li>
              <li>
                Content created (photos, videos) may be used in our portfolio or
                social channels, unless you opt out in writing.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Use of Website</h3>
        <Separator />
        <p className="text-muted-foreground">You agree not to:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>
            Post or transmit any harmful code, viruses or unlawful content
          </li>
          <li>Use the website for fraudulent or misleading purposes</li>
        </ul>
        <p className="text-muted-foreground">
          We may block access or take legal action in the event of misuse.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Intellectual Property</h3>
        <Separator />
        <p className="text-muted-foreground">
          All content, branding, designs, media and documents on adxps.com.au
          are the intellectual property of AD Express or our licensors, unless
          stated otherwise. You may not reproduce, copy or use our materials
          without written consent.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Limitation of Liability</h3>
        <Separator />
        <p className="text-muted-foreground">
          To the maximum extent permitted by law:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            We do not guarantee uninterrupted access to our services or website.
          </li>
          <li>
            AD Express is not liable for any indirect, incidental, or
            consequential damages, including missed flights, declined visas,
            delayed tax refunds, or event cancellations caused by third parties.
          </li>
        </ul>
        <p className="text-muted-foreground">
          Our liability is limited to the resupply of services or refund of fees
          paid.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Third Party Services</h3>
        <Separator />
        <p className="text-muted-foreground">
          We are not responsible for services provided by airlines, visa
          offices, the ATO, educational institutions, venues, or payment
          providers. Any disputes should be directed to the relevant provider.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Privacy</h3>
        <Separator />
        <p className="text-muted-foreground">
          Your use of our services is also governed by our Privacy Policy, which
          outlines how we collect, use, and protect your data. Visit
          adxps.com.au/privacy-policy to learn more.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Termination</h3>
        <Separator />
        <p className="text-muted-foreground">
          We reserve the right to suspend or terminate your access to services
          if:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>You breach these Terms</li>
          <li>We suspect fraud or illegal activity</li>
          <li>Required by law or government directive</li>
        </ul>
        <p className="text-muted-foreground">
          Our liability is limited to the resupply of services or refund of fees
          paid.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Amendments</h3>
        <Separator />
        <p className="text-muted-foreground">
          We reserve the right to update these terms of services at any time
          without prior notice. By continuing to use this site after any changes
          are made, you agree to be bound by the revised terms of services.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Governing Law</h3>
        <Separator />
        <p className="text-muted-foreground">
          These terms are governed by the laws of New South Wales, Australia.
          Any disputes will be handled in courts located in NSW.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">13. Contact Us</h3>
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
