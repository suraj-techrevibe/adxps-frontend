import React from "react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { consultServices } from "@/constants/consult/consult-services";

export function ConsultServiceSection() {
  return (
    <section
      id="services"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Our Services
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Looking for expert guidance? We offer trusted help in education,
            migration, career programs, and PTE preparation—your future starts
            here.
          </p>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {consultServices.map((option) => {
          return (
            <RevealWrapper key={option.id} className="w-full">
              <Card className="w-full">
                <CardContent className="space-y-2.5">
                  <div className="size-10 bg-primary rounded-lg flex justify-center items-center">
                    <option.icon className="size-5 text-white" />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">{option.title}</h2>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {option.description}
                    </p>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={option.href}>
                    <Button>Learn more</Button>
                  </Link>
                </CardFooter>
              </Card>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
