import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Education Counselling - AD Consult",
  description:
    "Discover expert education counselling with AD Consult to guide your academic and career choices confidently.",
};

export default function EducationCounsellingPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Education Counselling</h1>

        <Image
          unoptimized={true}
          alt="education-counselling"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN5QUxrEtShQ4L7GsX68zp2AEKbHBniPlVfxu1"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

        <p className="text-muted-foreground">
          The main reason for choosing AD Counsult is to get expert counselling.
          We have the best education counsellors who offer you impartial and
          professional advice on your further education and migration. AD
          Consult provides the best service and helps you to take better steps
          in your life.
        </p>

        <ul className="text-muted-foreground space-y-2">
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Choose the best education destination
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Scholarship Opportunity
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Changing University or Course
          </li>
        </ul>
      </div>

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
