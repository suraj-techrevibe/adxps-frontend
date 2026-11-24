import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Suspense } from "react";

import { VerifyAccountForm } from "@/components/forms/verify-account-form";

export const metadata: Metadata = {
  title: "Verify Account - AD Express Services",
  description:
    "Complete your account verification with AD Express Services to access all features and manage your services.",
};

export default function VerifyAccountPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2">
        <Link
          prefetch={false}
          href={process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000"}
          className="flex flex-col items-center gap-2 font-medium"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
            alt="logo"
            width={36}
            height={36}
            className="w-9 h-auto"
          />
          <span className="sr-only">ADXPS</span>
        </Link>

        <h1 className="text-xl font-bold">Verify Account</h1>

        <div className="text-center text-sm">
          Already have an account?&nbsp;
          <Link
            prefetch={false}
            href="/login"
            className="hover:underline underline-offset-4"
          >
            Login
          </Link>
        </div>
      </div>

      <Suspense fallback={null}>
        <VerifyAccountForm />
      </Suspense>
    </div>
  );
}
