import React from "react";
import { Metadata } from "next";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert";
import { WrenchIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard - Admin Panel",
};

export default function AdminDashboardPage() {
  return (
    <main>
      <Alert variant="default">
        <WrenchIcon />
        <AlertTitle>Under Construction</AlertTitle>
        <AlertDescription>
          We&apos;re still working on this site to bring the best experience.
          Hang tight and come back soon!
        </AlertDescription>
      </Alert>
    </main>
  );
}
