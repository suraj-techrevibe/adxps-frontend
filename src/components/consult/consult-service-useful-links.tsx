import React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { consultServices } from "@/constants/consult/consult-services";
import { ShieldCheckIcon, SquareUserIcon } from "lucide-react";

export function ConsultServiceUsefulLinks() {
  return (
    <Card className="shadow-none py-4">
      <CardContent className="px-4 space-y-1">
        <p className="font-semibold">Useful Links</p>
        <ul className="flex flex-col gap-1.5">
          <Link
            href="https://online.immi.gov.au/evo/firstParty?actionType=query"
            target="_blank"
          >
            <li className="flex gap-1.5 items-center">
              <SquareUserIcon className="size-4" />
              <p className="text-sm">Student Visa Condition</p>
            </li>
          </Link>
          <Link
            href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500#Eligibility"
            target="_blank"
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
