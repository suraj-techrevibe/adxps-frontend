import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Permanent Residency Visa - AD Consult",
  description:
    "Discover comprehensive permanent residency visa info with AD Consult. Expert guidance on eligibility, application, and benefits.",
};

export default function PermanentResidencyVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Permanent Residency Visa</h1>

        <p className="text-muted-foreground">
          Securing a PR visa requires meeting specific criteria based on your
          occupation, qualifications, work experience, and language proficiency.
          At Global Consult, our team of migration experts conducts a thorough
          eligibility assessment to determine your chances of success. We
          carefully analyze your profile, identify areas for improvement, and
          provide personalized advice on how to strengthen your application.
          With our guidance, you can increase your chances of obtaining a PR
          visa.
        </p>

        <p className="text-muted-foreground">
          The PR visa application process can be intricate and time-consuming.
          With Global Consult by your side, you can navigate through the
          complexities with confidence. Our experienced migration agents will
          assist you in compiling all the necessary documents, ensuring
          everything is submitted correctly and on time. We stay up-to-date with
          the latest visa regulations, ensuring your application aligns with the
          current immigration policies.
        </p>

        <p className="text-muted-foreground">
          Global Consult streamlines the PR visa application process, saving you
          time and effort. Our personalized approach means we cater to your
          specific needs, whether you are applying for a Skilled Independent
          Visa (subclass 189), Employer Nomination Scheme (subclass 186), or
          Partner Visa (subclass 820/801). We provide guidance from start to
          finish, helping you overcome any obstacles that may arise during the
          application process.
        </p>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
