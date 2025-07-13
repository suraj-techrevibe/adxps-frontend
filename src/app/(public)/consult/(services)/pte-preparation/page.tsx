import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "PTE Preparation | AD Consult",
};

export default function PtePreparationPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">PTE Preparation</h1>

        <p className="text-muted-foreground">
          PTE (Pearson Test of English) is a highly popular exam among the
          people from all corners of the globe, who want to accomplish their
          dream of studying abroad or become a permanent resident of an English
          speaking country like Australia. To smash the PTE exam with an
          excellent score, a person has to perform well in all of these four
          sections, as being weak in any of these might ruin your overall exam
          performance and final result.
        </p>

        <p className="text-muted-foreground">
          We can help you get prepared for your examination. You can boost your
          chance of getting desired score in PTE with our preparation classes.
        </p>
      </div>

      <Link href="/consult/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
