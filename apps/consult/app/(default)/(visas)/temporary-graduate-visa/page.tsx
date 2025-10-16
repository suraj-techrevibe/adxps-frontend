import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Temporary Graduate Visa - AD Consult",
  description:
    "Learn about the Temporary Graduate Visa with AD Consult — eligibility, application process, and benefits after graduation.",
};

export default function TemporaryGraduateVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Temporary Graduate Visa</h1>

        <p className="text-muted-foreground">
          Temporary Graduate Visa (Subclass 485) allows international students
          to live, study and work after you have finished your studies in
          Australia. There are three stream in this visa namely Gradutae Work
          Stream, Post-study work Stream and Second post-study work stream.
        </p>

        <p className="text-muted-foreground">
          With this visa, you can stay in Australia, usually for 18 months to 24
          months. You can also travel, work or study in Australia during your
          stay.
        </p>

        <p className="text-muted-foreground">
          You cannot extend this visa. However, you may be eligible for other
          skilled work visas. If your visa is expiring, contact us and our
          Registered Migration Agents will guide you to best possible option.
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
          <li>Be under 50 years of age</li>
          <li>Have held a student visa in the last 6 months</li>
          <li>Have a recent qualification in a CRICOS-registered course</li>
          <li>Attach specified evidence when you apply</li>
          <li>Meet English language requirements</li>
        </ol>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
