import React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HomeAboutSection() {
  return (
    <section className="px-6 py-12 grid md:grid-cols-3 gap-1 md:gap-6">
      <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
        Who We Are?
      </h3>

      <div className="md:col-span-2 flex flex-col gap-4 items-start">
        <p className="scroll-m-20 text-xl font-semibold tracking-tight">
          We are a dynamic and customer-focused agency dedicated to making life
          easier, whether you're planning a journey, pursuing opportunities
          abroad, or managing essential services. With a team of experienced
          professionals and a strong commitment to excellence, we aim to be your
          trusted partner in every step. At our core, we believe in delivering
          reliable, efficient, and personalized services that empower
          individuals and businesses to achieve more—locally and globally.
        </p>
        {/* <Link href="/about">
          <Button size="lg">Learn more</Button>
        </Link> */}
      </div>
    </section>
  );
}
