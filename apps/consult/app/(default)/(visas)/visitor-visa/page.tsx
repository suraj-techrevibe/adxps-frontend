import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Visitor Visa - AD Consult",
  description:
    "Learn about Visitor Visa options with AD Consult — eligibility, application process, and travel tips for short stays.",
};

export default function VisitorVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Visitor Visa</h1>

        <p className="text-muted-foreground">
          Visitor visa is for people who wish to visit Australia forshort period
          of time, with reason such as holiday, attending business work,
          visiting family and so on. You can find which visa you should apply
          for through government{" "}
          <Link
            prefetch={false}
            href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder/visit"
            target="_blank"
            className="underline"
          >
            link
          </Link>
          .
        </p>

        <p className="text-muted-foreground">
          There are several distinct visa streams available, each designed to
          accommodate different purposes and applicant needs. These streams
          include:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Visitor visa (subclass 600) – Business visitor stream</li>
          <li>Visitor visa (subclass 600) – Sponsored family stream</li>
          <li>
            Visitor visa (subclass 600) – Tourist stream (apply in Australia)
          </li>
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
          <li>Be a genuine visitor</li>
          <li>Have enough funds to support your stay and leave</li>
        </ol>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
