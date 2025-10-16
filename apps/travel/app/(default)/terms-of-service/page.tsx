import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Terms of Service - AD Travel",
  description:
    "Review the Terms of Service for AD Travel to learn about our service agreements, user responsibilities, and legal protections.",
};

export default function TermsOfServicePage() {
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
        <h3 className="text-xl font-bold">1. Booking & Payment</h3>
        <Separator />
        <p className="text-muted-foreground">
          Review the following terms applicable to all reservations.
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            All bookings are subject to availability at the time of reservation.
          </li>
          <li>
            A deposit (or full payment, where applicable) is required to confirm
            your booking.
          </li>
          <li>
            Final payment must be completed by the due date specified on your
            invoice.
          </li>
          <li>Prices may change until full payment is received.</li>
          <li>Payment methods accepted will be outlined on your invoice.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Flights</h3>
        <p className="text-muted-foreground">
          The following terms apply to all flight reservations made through AD
          Travels.
        </p>
        <Separator />
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            AD Travels acts solely as an agent for airlines. All flight bookings
            are governed by the airline&apos;s terms and conditions, including
            rules on baggage, check-in, and flight changes.
          </li>
          <li>
            Once airline tickets are issued, name changes are not permitted.
            Please ensure your name exactly matches your passport.
          </li>
          <li>
            Airlines may change flight schedules. AD Travels is not responsible
            for flight delays, cancellations, or missed connections caused by
            airlines.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. Tour Packages</h3>
        <Separator />
        <p className="text-muted-foreground">
          The following terms govern all tour package bookings with AD Travels.
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Details of tour inclusions (such as accommodation, transport, meals,
            and activities) will be clearly outlined in your itinerary.
          </li>
          <li>
            Any modifications after booking confirmation may incur additional
            fees or price adjustments.
          </li>
          <li>
            Certain tours may require a minimum number of participants. If a
            tour is cancelled due to insufficient numbers, we will offer a full
            refund or an alternative package.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">4. Cancellations & Refunds</h3>
        <Separator />
        <p className="text-muted-foreground">
          The following conditions apply to all cancellations and refund
          requests.
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Cancellation fees apply and vary depending on the service and
            proximity to the departure date.
          </li>
          <li>
            Refunds are subject to third-party supplier terms and may exclude
            non-refundable components (such as visa fees, airline penalties, and
            administrative costs).
          </li>
          <li>No refunds will be issued for no-shows or unused services.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Changes by AD Travels</h3>
        <Separator />
        <p className="text-muted-foreground">
          While we make every effort to deliver services as booked, we may need
          to modify itineraries due to circumstances beyond our control (e.g.
          weather, natural disasters, strikes, or government actions). If a
          significant change occurs, we will inform you as soon as possible and
          provide suitable alternatives of equal value.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. Travel Documents & Insurance</h3>
        <Separator />
        <p className="text-muted-foreground">
          You are responsible for ensuring you have valid passports, visas, and
          any necessary travel documentation. We strongly recommend purchasing
          comprehensive travel insurance covering medical emergencies,
          cancellations, delays, and baggage loss.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Liability</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Travels&apos; liability is limited as set out below and excludes
          events beyond our control.
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            AD Travels is not liable for injury, loss, damage, accident, or
            delay resulting from acts of God, government regulations, or actions
            of third-party service providers.
          </li>
          <li>
            We are not responsible for the conduct, negligence, or errors of
            airlines, hotels, or tour operators.
          </li>
          <li>
            Our maximum liability is limited to the total amount paid for the
            specific service in question.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Health & Safety</h3>
        <Separator />
        <p className="text-muted-foreground">
          You are responsible for understanding and meeting the health and
          vaccination requirements of your travel destination, including any
          COVID-19 regulations. Please inform us of any pre-existing medical
          conditions or special assistance requirements prior to booking.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Privacy Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Travels values your privacy. Your personal information will be
          collected solely for booking purposes and will not be shared with
          third parties without your consent, except as necessary to fulfill
          your booking.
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
