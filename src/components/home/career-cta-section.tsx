import React from "react";

import { Button } from "@/components/ui/button";

export function CareerCtaSection() {
  return (
    <section id="career-cta" className="px-6 py-12">
      <div className="px-6 py-12 border rounded-xl flex flex-col gap-6 items-center bg-primary">
        <div className="space-y-1 text-center max-w-2xl">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-white">
            Want to Work with Us?
          </h2>
          <p className="text-white">
            Join our passionate team and be part of a company that's making a
            real difference in connecting communities across Australia.
          </p>
        </div>

        <Button variant="outline" size="lg">
          Explore careers
        </Button>
      </div>
    </section>
  );
}
