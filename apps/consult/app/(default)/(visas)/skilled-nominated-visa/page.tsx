import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Skilled Nominated Visa - AD Consult",
  description:
    "Learn about the Skilled Nominated Visa with AD Consult—eligibility, application process, and benefits explained clearly.",
};

export default function SkilledNominatedlVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Skilled Nominated Visa</h1>

        <p className="text-muted-foreground">
          This visa lets nominated skilled workers live and work in Australia as
          permanent residents. With this visa, you can work and study anywhere
          in Australia. you can stay permanently in Australia.
        </p>

        <p className="text-muted-foreground">
          By obtaining this visa, you will gain permission to do the following:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Stay in Australia permanently</li>
          <li>Work and study in Australia</li>
          <li>
            Enroll in Australia&apos;s public health care scheme & medicare
          </li>
          <li>Sponsor your relatives to come to Australia</li>
          <li>Travel to and from Australia for 5 years</li>
          <li>If eligible, become an Australian citizen</li>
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
          <li>Have an occupation on the relevant skilled list</li>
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
