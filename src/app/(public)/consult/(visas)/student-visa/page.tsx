import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Student Visa | AD Consult",
};

export default function StudentVisaPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Student Visa</h1>

        <p className="text-muted-foreground">
          Student Visa (Subclass 500) allows you to visit Australia to
          participate in a course of study.
        </p>

        <p className="text-muted-foreground">
          With this visa you can study in an eligible course of study in
          Australia. You will be allowed to work 40 hours every 2 weeks period
          once course starts. However, you can work more during holiday period.
        </p>

        <p className="text-muted-foreground">
          If your Student visa will expire before your graduation you might be
          eligible for a Visitor visa (subclass 600). You will need a letter
          from your education provider with the date of your graduation. If you
          hold or held a student visa and completed specific qualifications in
          Australia in the last six months, you might be eligible for a
          Temporary Graduate visa (subclass 485).
        </p>

        <Image
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNZ3kh2uEPhlYHqvMnmUpOz7CR0XSa1Ikj2uTK"
          alt="student-visa"
          width={480}
          height={480}
          className="w-full object-cover aspect-video object-center rounded-xl border shadow-xs"
        />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Visa Eligibility</h1>

        <p className="text-muted-foreground">
          During your stay in Australia, you must maintain visa requirements and
          eligibilty. The requirements are:
        </p>

        <ol className="text-muted-foreground space-y-2 list-decimal px-4">
          <li>Be enrolled in a course of study in Australia</li>
          <li>Hold Overseas Student Health Cover (OSHC),</li>
          <li>Prove you have a welfare arrangement, if you are under 18</li>
          <li>Have enough money for your stay</li>
          <li>Meet English language requirements</li>
        </ol>

        <Link href="/consult/book-appointment">
          <Button>Contact us</Button>
        </Link>
      </div>
    </section>
  );
}
