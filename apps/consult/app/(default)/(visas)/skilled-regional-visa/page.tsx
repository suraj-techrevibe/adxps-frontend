import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Skilled Regional Visa - AD Consult",
  description:
    "Learn about the Skilled Regional Visa with AD Consult—eligibility, application process, and benefits for regional migration.",
};

export default function SkilledRegionalVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Skilled Regional Visa</h1>

        <p className="text-muted-foreground">
          Skilled Work Regional Visa (Subclass 491) is for skilled workers who
          want to live and work in regional Australia.
        </p>

        <p className="text-muted-foreground">
          By obtaining this visa, you will gain permission to do the following:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Stay in Australia for 5 years</li>
          <li>
            Live, work and study in a designated regional area of Australia
          </li>
          <li>
            Travel to and from Australia as many times as you want, while the
            visa is valid
          </li>
          <li>
            Apply for permanent residence after 3 years from the time your visa
            is granted
          </li>
        </ol>

        <p className="text-muted-foreground">
          You and all members of your family unit who are also holders of the
          visa, will need to live work and study in a designated regional area
          of Australia. Your nomination must not be withdrawn, or you will not
          be granted the visa.
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Visa Eligibility</h1>

        <p className="text-muted-foreground">
          To remain compliant during your stay in Australia, you&apos;ll need to
          follow all visa conditions and maintain your eligibility. Here are the
          specific requirements you&apos;ll need to observe:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>
            Be nominated to apply by a state or territory government agency, or
            an eligible relative must sponsor you
          </li>
          <li>Have an occupation on a relevant skilled occupation list</li>
          <li>Have a suitable skills assessment for the occupation</li>
          <li>Be invited to apply</li>
          <li>Satisfy the points test</li>
        </ol>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
