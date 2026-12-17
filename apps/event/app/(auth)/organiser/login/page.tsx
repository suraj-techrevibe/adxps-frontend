
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { PasswordInput } from "@workspace/ui/components/password-input";
import { toast } from "@workspace/ui/components/sonner";
import { useLoginUserMutation } from "@workspace/store/api/auth";
import { useLazyGetProfileQuery } from "@workspace/store/api/user";

export default function OrganiserLoginPage() {
  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const [getProfile] = useLazyGetProfileQuery();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await loginUser({ email, password }).unwrap();
      await getProfile().unwrap();
      router.replace("/organiser/dashboard");
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message ?? "Unable to sign in");
    }
  }

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="bg-muted relative hidden lg:block">
        <Image
          alt="ADXPS organiser portal"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN5pznpotShQ4L7GsX68zp2AEKbHBniPlVfxu1"
          width={600}
          height={600}
          unoptimized
          className="fixed inset-0 w-1/2 h-full object-cover object-bottom"
        />
      </div>

      <div className="bg-background flex min-h-dvh flex-col items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <Image
              unoptimized
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
              alt="ADXPS"
              width={44}
              height={44}
              className="w-11 h-auto"
            />

            <h1 className="text-2xl font-bold">
              Organiser Portal
            </h1>

            <p className="text-sm text-muted-foreground">
              Sign in with your authorised organiser account.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium"
              >
                Email
              </label>

              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium"
              >
                Password
              </label>

              <PasswordInput
                id="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            <div className="flex justify-end">
              <Link
                className="text-sm text-primary hover:underline"
                href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH ?? "http://localhost:3001"}/forgot-password`}
              >
                Forgot password?
              </Link>
            </div>

            <Button
              className="w-full"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Login"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Need an organiser account?{" "}
            <Link
              className="text-primary hover:underline"
              href="/become-organizer"
            >
              Apply to become an organiser
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
