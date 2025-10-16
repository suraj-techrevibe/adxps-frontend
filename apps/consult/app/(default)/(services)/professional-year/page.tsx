import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Professional Year - AD Consult",
  description:
    "Learn about the Professional Year program with AD Consult—enhance your skills and gain valuable work experience in your field.",
};

export default function ProfessionalYearPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Professional Year</h1>

        <Image
          unoptimized={true}
          alt="professional-year"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNvItygC0KYahNx34yDJLZm6wgfT7kXrjlRn1z"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

        <p className="text-muted-foreground">
          We provide a Professional year program service. In this, students can
          develop their career abilities in engineering, IT, and Accounting.
          Since Australia has several institutions which provide such training
          and education, through this consultancy you will get the best option
          for your future. With our wide range of partner providers, you can be
          assured you get the best possible program available.
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Skill Assessment</h1>

        <p className="text-muted-foreground">
          Having your skills assessed is a requirement for skilled migration to
          Australia under points tested, employer sponsored, graduate migrant
          and temporary graduate visas. Wherever you go in Australia some
          organization will take your skill assessment. If you pass on it, they
          will grant your visa. So you need to make yourself capable of passing
          such an assessment. If you do so, you will get a visa and work permit
          for australia.
        </p>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
