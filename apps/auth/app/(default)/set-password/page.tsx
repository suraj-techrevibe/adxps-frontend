import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Suspense } from "react";

import { SetPasswordForm } from "@/components/forms/set-password-form";

export const metadata: Metadata = {
  title: "Set Password - AD Express Services",
  description: "Set your password to activate your ADXPS organiser account.",
};

// Shared password setup is used by both invited users and other account activations.
export default function SetPasswordPage() {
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

        <h1 className="text-xl font-bold">Set Your Password</h1>
        <p className="text-center text-sm text-muted-foreground">
          Your ADXPS account is ready. Set a password to activate it.
        </p>
      </div>

      <Suspense fallback={null}>
        <SetPasswordForm />
      </Suspense>
    </div>
  );
}
