import React from "react";
import { Metadata } from "next";

import { RemitRedirection } from "@/components/remit/remit-redirection";

export const metadata: Metadata = {
  title: "Redirecting to AD Remit",
  description:
    "Download the AD Remit app for iOS or Android, or access the AD Remit website directly. Seamless money transfer made easy.",
};

export default function RemitRedirectionPage() {
  return <RemitRedirection />;
}
