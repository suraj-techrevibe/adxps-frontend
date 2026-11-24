import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password - AD Express Services",
  description:
    "Reset your AD Express Services account's password quickly and securely to regain access to your account.",
};

export default function ForgotPasswordPage() {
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

        <h1 className="text-xl font-bold">Forgot Password</h1>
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

      <ForgotPasswordForm />
    </div>
  );
}
