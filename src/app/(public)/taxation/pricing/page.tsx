import React from "react";
import { Metadata } from "next";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { taxationPricingOptions } from "@/constants/taxation/taxation-pricing-options";

export const metadata: Metadata = {
  title: "Pricing - AD Tax",
  description:
    "Explore AD Tax’s service pricing. Transparent, competitive rates for tax preparation, planning, and more.",
};

export default function TaxationPricingPage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Taxation Pricing</h1>

      <p className="text-muted-foreground">
        At AD Tax, we believe in complete transparency when it comes to our
        fees. Our taxation pricing page gives you a clear breakdown of costs for
        all our services—from individual tax filing to business tax preparation
        and audit support. We&apos;re committed to fair, upfront rates with no
        hidden charges, so you can plan confidently and focus on what matters.
        Explore our pricing options below and choose the plan that best fits
        your needs.
      </p>

      <div className="space-y-2">
        <h2 className="text-xl font-bold">Individuals</h2>
        <div className="border rounded-xl px-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[64px] text-muted-foreground">
                  S.N.
                </TableHead>
                <TableHead className="text-muted-foreground">Service</TableHead>
                <TableHead className="text-muted-foreground">
                  Description
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Price
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-muted-foreground">
              {taxationPricingOptions.individual.map((item, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {(index + 1).toString().padStart(2, "0")}
                    </TableCell>
                    <TableCell className="min-w-[100px] max-w-[100px] wrap-break-word whitespace-normal">
                      {item.title}
                    </TableCell>
                    <TableCell className="min-w-[200px] max-w-[200px] wrap-break-word whitespace-normal">
                      {item.description}
                    </TableCell>
                    <TableCell className="text-right">
                      ${item.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold">Shares or Crypto or CFD</h2>
        <div className="border rounded-xl px-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[64px] text-muted-foreground">
                  S.N.
                </TableHead>
                <TableHead className="text-muted-foreground">Service</TableHead>
                <TableHead className="text-muted-foreground">
                  Description
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Price
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-muted-foreground">
              {taxationPricingOptions.share.map((item, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {(index + 1).toString().padStart(2, "0")}
                    </TableCell>
                    <TableCell className="min-w-[100px] max-w-[100px] wrap-break-word whitespace-normal">
                      {item.title}
                    </TableCell>
                    <TableCell className="min-w-[200px] max-w-[200px] wrap-break-word whitespace-normal">
                      {item.description}
                    </TableCell>
                    <TableCell className="text-right">
                      ${item.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold">Uber or OLA or DIDI Taxi</h2>
        <div className="border rounded-xl px-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[64px] text-muted-foreground">
                  S.N.
                </TableHead>
                <TableHead className="text-muted-foreground">Service</TableHead>
                <TableHead className="text-muted-foreground">
                  Description
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Price
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-muted-foreground">
              {taxationPricingOptions.uber.map((item, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {(index + 1).toString().padStart(2, "0")}
                    </TableCell>
                    <TableCell className="min-w-[100px] max-w-[100px] wrap-break-word whitespace-normal">
                      {item.title}
                    </TableCell>
                    <TableCell className="min-w-[200px] max-w-[200px] wrap-break-word whitespace-normal">
                      {item.description}
                    </TableCell>
                    <TableCell className="text-right">
                      ${item.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold">Others</h2>
        <div className="border rounded-xl px-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[64px] text-muted-foreground">
                  S.N.
                </TableHead>
                <TableHead className="text-muted-foreground">Service</TableHead>
                <TableHead className="text-muted-foreground">
                  Description
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Price
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-muted-foreground">
              {taxationPricingOptions.others.map((item, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {(index + 1).toString().padStart(2, "0")}
                    </TableCell>
                    <TableCell className="min-w-[100px] max-w-[100px] wrap-break-word whitespace-normal">
                      {item.title}
                    </TableCell>
                    <TableCell className="min-w-[200px] max-w-[200px] wrap-break-word whitespace-normal">
                      {item.description}
                    </TableCell>
                    <TableCell className="text-right">
                      ${item.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </main>
  );
}
