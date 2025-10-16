import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "PTE Preparation - AD Consult",
  description:
    "Get expert PTE preparation tips and resources with AD Consult to boost your test scores and achieve your goals.",
};

export default function PtePreparationPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">PTE/NAATI Preparation</h1>

        <Image
          unoptimized={true}
          alt="professional-year"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNo2UNBEiw06ayiHzsGNLgkSAWeVB7FMhR9xXn"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

        <p className="text-muted-foreground">
          PTE (Pearson Test of English) is a highly popular exam among people
          from all corners of the globe who want to accomplish their dream of
          studying abroad or becoming a permanent resident of an
          English-speaking country like Australia. To smash the PTE exam with an
          excellent score, a person has to perform well in all four sections, as
          being weak in any of these might ruin your overall exam performance
          and final result. We can help you get prepared for your examination.
          You can boost your chance of getting your desired score in PTE with
          our preparation classes.
        </p>

        <p className="text-muted-foreground">
          We also offer NAATI preparation classes to help you gain the
          credentials needed for extra points in your Australian PR application.
          Our training is designed to develop your interpreting skills, improve
          accuracy, and help you confidently clear the CCL (Credentialed
          Community Language) test. With our guidance, you can significantly
          increase your chances of success and move one step closer to achieving
          your migration goals.
        </p>
      </div>

      <Link prefetch={false} href="/book-instructor">
        <Button>Book an instructor</Button>
      </Link>
    </section>
  );
}
