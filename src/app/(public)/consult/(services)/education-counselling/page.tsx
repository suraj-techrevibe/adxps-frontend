import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Education Counselling | AD Consult",
};

export default function EducationCounsellingPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Education Counselling</h1>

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

      <Link href="/consult/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
