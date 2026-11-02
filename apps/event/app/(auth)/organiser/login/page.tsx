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
import { useLoginUserMutation } from "@/store/api/auth-api";
import { useLazyGetProfileQuery } from "@/store/api/user-api";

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
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Unable to sign in");
    }
  }

  return (
    <main className="min-h-dvh grid lg:grid-cols-2 bg-background">
      <section className="hidden lg:flex flex-col justify-between bg-[#101f49] p-12 text-white">
        <div className="flex items-center gap-3">
          <Image
            src="/images/event_logo.png"
            alt="AD Events"
            width={52}
            height={52}
            className="rounded-xl"
          />
          <span className="text-xl font-semibold">AD Events</span>
        </div>
        <div className="max-w-md">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-white/60">
            Organiser portal
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Bring your event to life.
          </h1>
          <p className="mt-4 text-white/70">
            Manage your events, bookings, guests and team access from one place.
          </p>
        </div>
        <p className="text-sm text-white/50">AD Events by ADXPS</p>
      </section>

      <section className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md space-y-8">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Image
              src="/images/event_logo.png"
              alt="AD Events"
              width={56}
              height={56}
              className="mb-5 rounded-xl lg:hidden"
            />
            <h2 className="text-3xl font-bold">Organiser login</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to manage your events and event team.
            </p>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Link
                  className="text-sm text-primary hover:underline"
                  href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH ?? "http://localhost:3001"}/forgot-password`}
                >
                  Forgot password?
                </Link>
              </div>
              <PasswordInput
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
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
      </section>
    </main>
  );
}
