import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Partner Visa - AD Consult",
  description:
    "Get detailed partner visa information with AD Consult. Expert guidance on application processes and eligibility criteria.",
};

export default function PartnerVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Partner Visa (Permanent)</h1>

        <p className="text-muted-foreground">
          Partner visa (Subclass 801) lets the de facto partner or spouse of an
          Australian citizen, Australian permanent resident or eligible New
          Zealand citizen live in Australia permanently. It is usually only for
          people who currently hold a temporary Partner visa (subclass 820).
        </p>

        <p className="text-muted-foreground">
          By obtaining this visa, you will gain permission to do the following:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Live, work and study in Australia indefinitely</li>
          <li>Sponsor eligible family members to come to Australia</li>
          <li>Apply for Australian citizenship if eligible</li>
          <li>Enroll in Australia’s public healthcare scheme & medicare</li>
        </ol>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Partner Visa (Temporary)</h1>

        <p className="text-muted-foreground">
          Partner visa (Subclass 820) lets the de facto partner or spouse of an
          Australian citizen, Australian permanent resident or eligible New
          Zealand citizen live in Australia temporarily. Getting this visa is
          the first step towards a permanent Partner visa (subclass 801).
        </p>

        <p className="text-muted-foreground">With this visa you can:</p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>
            Live, work and study in Australia while we process your permanent
            Partner visa
          </li>
          <li>Travel to and from Australia as many times as you want</li>
          <li>Attend free English language classes provided by the adult</li>
          <li>Migrant English Program if you are eligible</li>
        </ol>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Visa Eligibility</h1>

        <p className="text-muted-foreground">
          To remain compliant during your stay in Australia, you&apos;ll need to
          follow all visa conditions and maintain your eligibility. Here are the
          specific requirements you&apos;ll need to observe:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Hold a temporary Partner visa (subclass 820)</li>
          <li>
            In most cases, continue to be in a married or de facto relationship
            with your sponsor
          </li>
          <li>Meet relationship requirements</li>
        </ol>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
