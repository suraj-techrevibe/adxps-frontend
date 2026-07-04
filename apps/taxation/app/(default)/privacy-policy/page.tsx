import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Separator } from "@workspace/ui/components/separator";

export const metadata: Metadata = {
  title: "Privacy Policy - AD Tax",
  description:
    "Explore AD Tax’s Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          We use your personal data to provide and improve the service. By using
          the service, you agree to the collection and use of information in
          accordance with this privacy policy.
        </p>

        <p className="text-muted-foreground">
          Effective Date: January 01, 2023
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">1. Introduction</h3>
        <Separator />
        <p className="text-muted-foreground">
          AD TAX, operating under AD Express Services, provides reliable and
          client-focused tax services to individuals and businesses. AD TAX
          works in partnership with Expert Business and Tax Advisory (EBTA), a
          registered Australian Tax Agent (Tax Agent Registration No. 25220559)
          and CPA Public Practice, to deliver professional taxation and advisory
          services. We are committed to protecting your personal information in
          accordance with the Australian Privacy Principles (APPs) under the
          Privacy Act 1988 (Cth). This Privacy Policy explains how AD TAX
          collects, holds, uses, and discloses your personal information.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">2. Scope</h3>
        <Separator />
        <p className="text-muted-foreground">
          This policy applies to all personal information collected by AD TAX
          from clients, employees, contractors, and other individuals. It
          governs how we manage personal information collected in person,
          online, via telephone, email, or through our website:
          https://tax.adxps.com.au.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          3. Personal Information We Collect
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may collect the following types of personal information:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>
            Identity Information: Full name, date of birth, gender, Tax File
            Number (TFN), and identification documents.
          </li>
          <li>Contact Information: Address, phone numbers, and email.</li>
          <li>
            Financial Information: Bank details, income and expense records,
            investment and superannuation info.
          </li>
          <li>
            Employment Information: Employer name, occupation, PAYG summaries,
            salary.
          </li>
          <li>
            Sensitive Information: Health-related or other sensitive data with
            consent.
          </li>
          <li>
            Digital Interaction Information: IP address, cookies, website usage.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          4. How We Collect Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We collect personal information through various means, including:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Directly through consultations, calls, emails, and forms.</li>
          <li>From third parties such as employers or banks (with consent).</li>
          <li>From government agencies like the ATO.</li>
          <li>From public or referral sources with consent.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          5. Why We Collect, Use, Hold and Disclose Your Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We use personal information for:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Tax returns, BAS/IAS preparation and lodgement.</li>
          <li>Tax and business advisory services.</li>
          <li>Communicating about financial matters.</li>
          <li>Legal compliance and internal operations.</li>
        </ul>
        <p className="text-muted-foreground">
          We will not use or share your data for other purposes without consent
          or legal obligation.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">
          6. Disclosure of Personal Information
        </h3>
        <Separator />
        <p className="text-muted-foreground">
          We may share your information with:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>ATO and government authorities.</li>
          <li>Financial institutions.</li>
          <li>Trusted service providers and consultants.</li>
          <li>With your express consent.</li>
        </ul>
        <p className="text-muted-foreground">
          All disclosures comply with privacy legislation.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">7. Storage and Security</h3>
        <Separator />
        <p className="text-muted-foreground">
          We protect your information through:
        </p>
        <ul className="list-disc text-muted-foreground pl-4 space-y-1">
          <li>Secure digital systems with encryption.</li>
          <li>Confidentiality agreements.</li>
          <li>Secure data destruction.</li>
          <li>Cybersecurity reviews and updates.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">8. Access and Correction</h3>
        <Separator />
        <p className="text-muted-foreground">
          You can request access or corrections to your data under APP 12 and 13
          by contacting us via the details provided.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">9. Complaints and Enquiries</h3>
        <Separator />
        <p className="text-muted-foreground">
          To report concerns or complaints, contact us directly. If unresolved,
          you may contact the OAIC.
        </p>
        <div>
          <p className="text-muted-foreground">
            Website:{" "}
            <Link
              prefetch={false}
              href="https://www.oaic.gov.au"
              target="_blank"
              className="hover:underline"
            >
              https://www.oaic.gov.au
            </Link>
          </p>
          <p className="text-muted-foreground">
            Phone:{" "}
            <Link
              prefetch={false}
              href="tel:1300363992"
              className="hover:underline"
            >
              1300 363 992
            </Link>
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">10. Cross-Border Disclosure</h3>
        <Separator />
        <p className="text-muted-foreground">
          We generally do not send data overseas. If needed (e.g., cloud
          storage), we comply with APP 8.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">11. Anonymity and Pseudonymity</h3>
        <Separator />
        <p className="text-muted-foreground">
          You may engage with us anonymously where lawful, though full identity
          is needed for tax services.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">12. Updates to This Policy</h3>
        <Separator />
        <p className="text-muted-foreground">
          We may revise this policy. The latest version will be at &nbsp;
          <Link
            prefetch={false}
            href="https://tax.adxps.com.au/privacy-policy"
            className="hover:underline break-all"
          >
            https://tax.adxps.com.au/privacy-policy
          </Link>
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold">13. Contact Us</h3>
        <Separator />
        <p className="text-muted-foreground">
          If you have any questions regarding these privacy polices, please
          contact us:
        </p>
        <ul className="space-y-1 text-muted-foreground">
          <li>
            Phone:{" "}
            <Link
              prefetch={false}
              href="tel:0290598258"
              className="hover:underline"
            >
              (02) 9059 8258
            </Link>
          </li>
          <li>
            Mobile:{" "}
            <Link
              prefetch={false}
              href="tel:+61451618045"
              className="hover:underline"
            >
              +61 451 618 045
            </Link>
          </li>
          <li>
            Email:{" "}
            <Link
              prefetch={false}
              href="mailto:tax@adxps.com.au"
              className="hover:underline"
            >
              tax@adxps.com.au
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
