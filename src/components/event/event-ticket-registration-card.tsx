import React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EventTicketRegistrationCard() {
  return (
    <Card className="h-fit">
      <CardContent className="flex justify-between gap-2 items-center">
        <h4 className="text-xl font-bold">Free</h4>

        <Button>Get Tickets</Button>
      </CardContent>
    </Card>
  );
}
