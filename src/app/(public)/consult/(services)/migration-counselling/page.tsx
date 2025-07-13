import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Migration Counselling | AD Consult",
};

export default function MigrationCounsellingPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Migration Counselling</h1>

        <p className="text-muted-foreground">
          We provide logical and quality migration consultation. Our
          accomplished and experienced Registerd Migration Agents will help you
          in the legitimate and documentation process to migrate for study,
          work, and travel or business reasons. Along with your visa, you will
          get best counselling which makes your migration comfortable and
          happier. We will guide you where to continue your further study and
          how to manage all the stuff there.
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Our Services</h1>

        <p className="text-muted-foreground">
          Our wide range of services will ensure all your education queries and
          process are met.
        </p>

        <ul className="text-muted-foreground space-y-2">
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Visa Application Process
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Migration Counselling
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Regional Migration
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="size-4" />
            Migrate to Australia
          </li>
        </ul>
      </div>

      <Link href="/consult/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
