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
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates
          qui odit corporis, possimus voluptatum non? Ipsum obcaecati at
          eligendi amet doloremque eaque, ipsa vel inventore atque,
          necessitatibus ab aut debitis architecto, illum quis! Modi adipisci,
          ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere
          amet ullam sed illum placeat eligendi.
        </p>
        {/* <Link href="/about">
          <Button size="lg">Learn more</Button>
        </Link> */}
      </div>
    </section>
  );
}
