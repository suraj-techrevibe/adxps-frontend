import React from "react";
import Link from "next/link";
import { ShieldCheckIcon, SquareUserIcon } from "lucide-react";

import { Card, CardContent } from "@workspace/ui/components/card";

export function UsefulLinks() {
  return (
    <Card className="shadow-none py-4 dark:bg-background">
      <CardContent className="px-4 space-y-3">
        <p className="font-semibold">Useful Links</p>

        <ul className="flex flex-col gap-2">
          <Link
            prefetch={false}
            target="_blank"
            href="https://online.immi.gov.au/evo/firstParty?actionType=query"
          >
            <li className="flex gap-1.5 items-center">
              <SquareUserIcon className="size-4" />
              <p className="text-sm">Student Visa Condition</p>
            </li>
          </Link>

          <Link
            prefetch={false}
            target="_blank"
            href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500#Eligibility"
          >
            <li className="flex gap-1.5 items-center">
              <ShieldCheckIcon className="size-4" />
              <p className="text-sm">Check Eligibilty</p>
            </li>
          </Link>
        </ul>
      </CardContent>
    </Card>
  );
}
