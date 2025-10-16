import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Health Cover - AD Consult",
  description:
    "Learn about health cover options with AD Consult. Expert advice to help you choose the best insurance for your needs.",
};

export default function HealthCoverPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Health Cover</h1>

        <Image
          unoptimized={true}
          alt="health-cover"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNoW2SSBiw06ayiHzsGNLgkSAWeVB7FMhR9xXn"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

        <p className="text-muted-foreground">
          Australia has a world-class healthcare system that includes both
          public and private services. For overseas visitors and students,
          having health cover is often mandatory to ensure access to affordable
          medical treatment while in Australia. Two main types of health cover
          are specifically designed for people from overseas: Overseas Student
          Health Cover (OSHC) and Overseas Visitor Health Cover (OVHC).
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">OSHC</h1>

        <p className="text-muted-foreground">
          In Australia, Overseas Student Health Cover (OSHC) is a mandatory
          requirement of your student visa unless an exception applies. You must
          have OSHC for the entire time you are studying here. OSHC helps you
          easily access medical services while you are in Australia – so you can
          focus on your studies and enjoying your time here.
        </p>

        <p className="text-muted-foreground">
          To meet the student visa requirements and eligibility for OSHC the
          Australian Government requires that you have continuous OSHC for the
          entire length of your stay in Australia.
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">OVHC</h1>

        <p className="text-muted-foreground">
          Overseas Visitor Health Cover (OVHC) is health insurance for
          international visitors visiting or working in Australia on a temporary
          visa. OVHC is available for people travelling to Australia on
          holidays, visiting relatives, or for those who are working on a
          temporary basis.
        </p>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
