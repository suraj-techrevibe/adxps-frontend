import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Migration Counselling - AD Consult",
  description:
    "Get expert migration counselling with AD Consult. Guidance on visas, immigration processes, and settlement support.",
};

export default function MigrationCounsellingPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Migration Counselling</h1>

        <Image
          unoptimized={true}
          alt="migration-counselling"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNYcIfAgSu47B0RTPyAwMgDlr2jQiShVJKxkfd"
          width={480}
          height={480}
          className="w-full h-auto aspect-video rounded-xl border shadow-sm object-cover"
        />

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

      <Link prefetch={false} href="/book-appointment">
        <Button>Book an appointment</Button>
      </Link>
    </section>
  );
}
