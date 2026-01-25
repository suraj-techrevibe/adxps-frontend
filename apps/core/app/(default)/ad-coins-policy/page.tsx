import React from "react";
import { Metadata } from "next";
import { Separator } from "@workspace/ui/components/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";

export const metadata: Metadata = {
  title: "AD Coins Policy - AD Express Services",
  description:
    "Learn about the AD Coins Policy, including how to earn points, convert them into vouchers, redeem discounts, and understand expiration rules and verification processes.",
};

export default function ADCoinsPolicyPage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">AD Coins Policy</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          The AD Coins Policy outlines how users earn reward points, convert
          them into vouchers, and redeem discounts for eligible services,
          including applicable rules and expiration terms.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2026
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Introduction</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Coins is a loyalty rewards program designed to reward users for
          completing services booked through the AD Express Services platform.
          Users earn AD Coins after successful service completion and may later
          redeem those coins by converting them into vouchers for discounts on
          future services.
        </p>
        <p className="text-muted-foreground">
          This policy explains how AD Coins are earned, redeemed, verified, and
          managed.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. What Are AD Coins?</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Coins are reward points issued by AD Express Services to eligible
          users after the successful completion of services. AD Coins:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Have no cash value</li>
          <li>Are non-transferable</li>
          <li>Can only be redeemed as vouchers for service discounts</li>
          <li>
            Cannot be automatically credited or redeemed without verification
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">3. How AD Coins Are Issued</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Coins are not issued automatically.
        </p>
        <h4 className="text-lg font-bold">
          3.1 Service Completion Requirement
        </h4>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            AD Coins are granted only after a service has been successfully
            completed.
          </li>
          <li>Cancelled, failed, or refunded services are not eligible.</li>
        </ul>
        <h4 className="text-lg font-bold">3.2 Manual Issuance</h4>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            After service completion, AD staff will review and verify the
            booking.
          </li>
          <li>
            Once verified, the applicable AD Coins will be manually credited to
            the user&apos;s account.
          </li>
        </ul>
        <p className="text-muted-foreground">
          AD Express Services reserve the right to delay or deny coin issuance
          if verification requirements are not met.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">4. AD Coins Earning Structure</h3>
        <Separator />
        <div className="border-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-muted-foreground">
                  Booking Type
                </TableHead>
                <TableHead className="text-muted-foreground">
                  AD Coins Earned
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="text-muted-foreground">
                <TableCell>Standard service booking</TableCell>
                <TableCell>25 points</TableCell>
              </TableRow>
              <TableRow className="text-muted-foreground">
                <TableCell>Event ticket booking</TableCell>
                <TableCell>15 points</TableCell>
              </TableRow>
              <TableRow className="text-muted-foreground">
                <TableCell>Remittance</TableCell>
                <TableCell>15 points</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <p className="text-muted-foreground">Notes:</p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Points are awarded per completed booking.</li>
          <li>
            Promotional or bonus points may be governed by separate terms.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">5. Minimum Points Requirement</h3>
        <Separator />
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Users must accumulate a minimum of 75 AD Coins before they are
            eligible to redeem points.
          </li>
          <li>Redemption is not permitted below this threshold.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">6. AD Coins to Voucher Conversion</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Coins can be converted into discount vouchers based on the
          following rules:
        </p>
        <h4 className="text-lg font-bold">6.1 Conversion Rate</h4>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>15 AD Coins = A$1 voucher</li>
        </ul>
        <h4 className="text-lg font-bold">6.2 Voucher Purchase Rules</h4>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Minimum redemption: 75 AD Coins</li>
          <li>Vouchers can only be purchased in multiples of 15 AD Coins</li>
          <li>
            Examples: 75 points = A$5 voucher, 90 points = A$6 voucher, 150
            points = A$10 voucher
          </li>
        </ul>

        <p className="text-muted-foreground">
          Partial or fractional point redemption is not allowed.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          7. Voucher Redemption Process (Manual Verification)
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          Voucher redemption is a manual process and requires staff
          verification.
        </p>
        <h4 className="text-lg font-bold">Redemption Steps</h4>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>The user converts AD Coins into a voucher.</li>
          <li>A voucher code is generated and provided to the user.</li>
          <li>
            The user sends the voucher code to AD Express Services&apos; staff
            via WhatsApp or another approved social platform.
          </li>
          <li>
            AD Express Services&apos; staff verifies: Voucher validity, Voucher
            balance & Expiration status.
          </li>
          <li>
            Upon successful verification, AD staff applies the corresponding
            discount to the service.
          </li>
        </ul>
        <p className="text-muted-foreground">
          Discounts are applied only after staff confirmation.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Voucher Usage Rules</h3>
        <Separator />
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Vouchers can only be used for eligible services of AD Express.
          </li>
          <li>
            Vouchers cannot be: Exchanged for cash, Transferred to another user
            or Refunded once redeemed.
          </li>
          <li>
            AD Express Services reserve the right to limit voucher usage per
            service or per user.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Voucher Expiration</h3>
        <Separator />
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>All vouchers expire 90 days from the date of issuance.</li>
          <li>Expired vouchers are automatically invalid.</li>
          <li>
            No extensions, refunds, or replacements will be provided for expired
            vouchers.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. AD Coins Expiration</h3>
        <Separator />
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            AD Coins do not expire unless stated otherwise under a specific
            promotion.
          </li>
          <li>
            Once converted into a voucher, the voucher expiration rules apply.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Misuse, Abuse, and Fraud</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Express Services reserve the right to:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Reject voucher redemption requests</li>
          <li>Revoke AD Coins or vouchers obtained through misuse or fraud</li>
          <li>Suspend or terminate user accounts for policy violations</li>
          <li>
            Correct balances in the event of system or administrative errors
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Policy Changes</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD Express Services may modify or discontinue the AD Coins program at
          any time, including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Earning rules</li>
          <li>Redemption thresholds</li>
          <li>Conversion rates</li>
          <li>Expiration policies</li>
        </ul>
        <p className="text-muted-foreground">
          Updated terms will be published on this policy page.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">13. Support and Contact</h3>
        <Separator />
        <p className="text-muted-foreground">
          For questions related to AD Coins, vouchers, or redemption status,
          users may contact AD Express Services&apos; support through official
          communication channels, including WhatsApp or other approved
          platforms.
        </p>
      </div>
    </main>
  );
}
