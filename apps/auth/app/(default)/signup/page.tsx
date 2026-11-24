import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Suspense } from "react";

import { SignupForm } from "@/components/forms/signup-form";

export const metadata: Metadata = {
  title: "Signup - AD Express Services",
  description:
    "Create your AD Express Services account today for easy access to our agency's services, updates, and exclusive offers.",
};

export default function SignupPage() {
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

        <h1 className="text-xl font-bold">Create an account</h1>
        <div className="text-center text-sm">
          Already have an account?&nbsp;
          <Link
            prefetch={false}
            href="/login"
            className="font-semibold text-primary hover:underline underline-offset-4"
          >
            Login
          </Link>
        </div>
      </div>

      <Suspense fallback={null}>
        <SignupForm />
      </Suspense>

      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our&nbsp;
        <Link
          prefetch={false}
          href={`${process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000"}/terms-of-service`}
        >
          Terms of Service
        </Link>
        &nbsp;and&nbsp;
        <Link
          prefetch={false}
          href={`${process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000"}/privacy-policy`}
        >
          Privacy Policy
        </Link>
        .
      </div>
    </div>
  );
}

