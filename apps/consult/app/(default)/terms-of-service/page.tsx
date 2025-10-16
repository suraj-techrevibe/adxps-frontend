import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Terms of Service - AD Consult",
  description:
    "Review the Terms of Service for AD Consult to learn about our service agreements, user responsibilities, and legal protections.",
};

export default function TermsOfServicePage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Our terms of service outline the rules and guidelines for using AD
          Consult. By accessing or using our platform, you agree to comply with
          these terms, which govern your relationship with us and ensure a safe
          and fair experience for all users.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. About us</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Consult Services offers services including but not limited to:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Education counselling and student visa guidance</li>
          <li>Migration advice and visa application support</li>
          <li>PTE, NAATI, and general english training</li>
          <li>Referrals to associated services through trusted partners</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Use of the Website</h3>
        <Separator />
        <p className="text-muted-foreground">
          You agree to use the website and any services offered in accordance
          with:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>These Terms and Conditions</li>
          <li>Our Privacy Policy</li>
          <li>Any additional terms on specific service or course pages</li>
          <li>Applicable Australian laws and regulations</li>
        </ul>
        <p className="text-muted-foreground">
          You must not misuse our website for any unlawful purpose or submit
          false or misleading information.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          3. Booking Appointments and Courses
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          When you submit your details via our booking forms for: Education or
          migration consultations, or PTE, NAATI, or English language courses,
          you acknowledge that:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            The information you provide is accurate, complete, and current
          </li>
          <li>
            Submitting a form does not guarantee a confirmed appointment or
            enrolment until we follow up with a confirmation via email, phone,
            or SMS
          </li>
          <li>
            We may request additional documents or details to process your
            request or provide suitable advice
          </li>
        </ul>
        <p className="text-muted-foreground">
          We reserve the right to cancel or reschedule appointments or course
          sessions with prior notice due to staff availability or unforeseen
          circumstances.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">4. Fees and Payments</h3>
        <Separator />
        <p className="text-muted-foreground">
          Some of our services or courses may require payment. When applicable:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>You will be informed of any costs in advance</li>
          <li>
            Payments must be made by the method stated (e.g. bank transfer,
            card, or online payment gateway)
          </li>
          <li>
            Refunds are subject to our cancellation or refund policy (see below)
          </li>
        </ul>
        <p className="text-muted-foreground">
          For consultation services that are free, you agree to use the
          appointment for genuine advisory needs only.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Cancellation and Refunds</h3>
        <Separator />
        <p className="text-muted-foreground">Consultations:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            You may cancel or reschedule at least 24 hours before your scheduled
            appointment by contacting us.
          </li>
          <li>
            No-shows or last-minute cancellations may limit your ability to
            rebook in the future.
          </li>
        </ul>
        <p className="text-muted-foreground">Courses (PTE/NAATI/English):</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Refunds may be available for cancellations made at least 3 business
            days before the course start date.
          </li>
          <li>
            After the course has commenced, no refund will be issued unless
            required under Australian Consumer Law.
          </li>
          <li>
            In case of trainer unavailability or minimum class size not being
            met, we reserve the right to reschedule or offer a refund.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Accuracy of Information</h3>
        <Separator />
        <p className="text-muted-foreground">
          While we strive to provide accurate and up-to-date information on our
          website and during appointments, AD Consult does not guarantee the
          completeness, accuracy, or suitability of all information provided,
          especially where it relies on third-party institutions, immigration
          authorities, or testing bodies.
        </p>
        <p className="text-muted-foreground">
          Final decisions regarding visa approvals or exam results are beyond
          our control.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Privacy</h3>
        <Separator />
        <p className="text-muted-foreground">
          All personal information collected via our website, forms, emails, or
          social platforms is handled according to our Privacy Policy. You
          consent to us using your data to contact you, provide services, and
          refer you to relevant third-party providers where necessary.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Intellectual Property</h3>
        <Separator />
        <p className="text-muted-foreground">
          All content on our website—including text, logos, designs, and
          graphics—is the intellectual property of AD Consult Services or its
          licensors. You may not copy, reproduce, or distribute our content
          without prior written permission.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Third-Party Services and Links</h3>
        <Separator />
        <p className="text-muted-foreground">
          Our website or advisors may refer you to external websites or
          third-party service providers (e.g., universities, testing bodies,
          migration agents). While we may assist in referrals, we are not
          responsible for the services or privacy practices of these third
          parties.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Limitation of Liability</h3>
        <Separator />
        <p className="text-muted-foreground">
          To the fullest extent permitted by law, AD Consult Services and its
          staff are not liable for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Any loss, damage, or cost arising from the use of our services or
            website
          </li>
          <li>Reliance on advice or referrals provided during consultations</li>
          <li>
            Errors caused by incorrect or incomplete information supplied by you
          </li>
        </ul>
        <p className="text-muted-foreground">
          Our liability is limited to resupplying the relevant service or
          refunding applicable fees paid.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Amendments</h3>
        <Separator />
        <p className="text-muted-foreground">
          We reserve the right to amend these Terms and Conditions at any time.
          Updated terms will be posted on our website. Continued use of the site
          or services indicates your acceptance of the revised terms.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Contact Us</h3>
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
