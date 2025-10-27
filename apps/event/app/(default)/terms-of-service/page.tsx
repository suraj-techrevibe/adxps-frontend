import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Terms of Service - AD Event",
  description:
    "Review the Terms of Service for AD Event to learn about our service agreements, user responsibilities, and legal protections.",
};

export default function TermsOfServicePage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Our Terms of Service outline the rules and guidelines for using AD
          Event. By accessing or using our platform, you agree to comply with
          these terms, which govern your relationship with us and ensure a safe,
          secure, and fair experience for all users.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Use of the Website</h3>
        <Separator />
        <p className="text-muted-foreground">
          The content and services provided on this website are for general
          informational and booking purposes only. While we strive to ensure
          accuracy, we do not guarantee that all event listings, availability,
          or details are error-free. You must not use this website for any
          unlawful, fraudulent, or harmful activities, including attempts to
          disrupt or misuse our systems.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Personal Information & Privacy</h3>
        <Separator />
        <p className="text-muted-foreground">
          When booking tickets, you may be required to provide personal and
          payment information (e.g., name, email, and billing details). We
          handle all personal data in accordance with the Australian Privacy
          Principles (APPs) and our Privacy Policy . You are responsible for
          ensuring the accuracy of all information you provide to us at the time
          of booking.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          3. Ticket Purchase and Booking Policy
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          By purchasing a ticket through AD Event, you agree to the following:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            All ticket sales are subject to event availability and confirmation.
          </li>
          <li>
            Please review event details carefully before making a purchase, as
            all sales are considered final unless otherwise stated.
          </li>
          <li>
            Tickets are issued electronically to the email address provided
            during checkout.
          </li>
          <li>
            You are responsible for ensuring your email address and payment
            information are entered correctly.
          </li>
        </ul>
        <p className="text-muted-foreground">
          AD Event acts as a booking intermediary between customers and event
          organizers.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. Refunds, Cancellations, and Event Changes
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          Refunds and cancellations are subject to the event organizer’s policy
          and applicable Australian Consumer Law.
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Event Cancellation: If an event is cancelled, a refund or credit
            will be issued as directed by the organizer.
          </li>
          <li>
            Event Rescheduling: If an event is rescheduled, your ticket remains
            valid for the new date unless otherwise advised.
          </li>
          <li>
            Customer Cancellations: Refunds for change-of-mind or personal
            reasons are not guaranteed unless permitted by the organizer.
          </li>
        </ul>
        <p className="text-muted-foreground">
          AD Event is not responsible for refunds or changes beyond what the
          event organizer authorizes.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Intellectual Property</h3>
        <Separator />
        <p className="text-muted-foreground">
          All content on this site—including logos, text, graphics, images, and
          layout—is the property of AD Event, AD Express Services, or our
          partners. You may not copy, reproduce, distribute, or exploit any
          content without prior written permission.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Disclaimer of Liability</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Event provides event information and booking services “as is.” We
          make no warranties regarding the availability, reliability, or
          accuracy of event listings or services. To the maximum extent
          permitted by law, AD Event is not liable for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Losses or damages arising from the use or inability to use our
            website or services.
          </li>
          <li>Inaccurate information provided by event organizers.</li>
          <li>Cancellations, postponements, or changes to events.</li>
          <li>
            Personal injury, property loss, or damages incurred at events.
          </li>
        </ul>
        <p className="text-muted-foreground">
          Your attendance at events is at your own risk.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Third-Party Links and Services</h3>
        <Separator />
        <p className="text-muted-foreground">
          Our website may include links to third-party websites for your
          convenience. We do not control or endorse these third-party sites and
          are not responsible for their content, services, or privacy practices.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Data Security</h3>
        <Separator />
        <p className="text-muted-foreground">
          We use secure servers, encryption, and restricted access measures to
          protect your data. However, no online system is completely secure. By
          using our services, you acknowledge that internet transmissions carry
          inherent risks, and AD Event is not responsible for unauthorized
          access beyond our reasonable control.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Prohibited Conduct</h3>
        <Separator />
        <p className="text-muted-foreground">
          When using our website, you agree not to:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Engage in fraudulent, abusive, or deceptive behavior.</li>
          <li>Use bots, scripts, or automation tools to purchase tickets.</li>
          <li>
            Attempt to disrupt or compromise the security of the platform.
          </li>
          <li>
            Resell tickets in violation of event organizer or legal
            restrictions.
          </li>
        </ul>
        <p className="text-muted-foreground">
          We reserve the right to cancel any ticket or transaction that violates
          these terms.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          10. Service Modifications and Availability
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may modify, suspend, or discontinue any part of our website or
          services at any time without prior notice. While we aim to ensure
          continuous service, we do not guarantee uninterrupted access or that
          our website will always be error-free.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Changes to These Terms</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may update these Terms of Service periodically. The most recent
          version will always be available at
          https://event.adxps.com.au/terms-of-service . By continuing to use our
          website after updates, you agree to the revised terms.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions or concerns about these Terms of Service,
          please contact us:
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
