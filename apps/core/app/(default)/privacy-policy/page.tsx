import { Metadata } from "next";

import { HtmlContent } from "@workspace/ui/components/html-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy - AD Express Services",
  description:
    "Explore AD Express Services' Privacy Policy to understand how we handle your personal data with care, ensuring transparency, confidentiality, and full compliance with privacy regulations.",
};

async function getSiteContent(scope: string, type: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_DOMAIN_API}/site-content/public/${scope}/${type}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return (await res.json()) as { title?: string; body?: string } | null;
  } catch {
    return null;
  }
}

export default async function PrivacyPolicyPage() {
  const scope = "CORE";
  const doc = await getSiteContent(scope, "PRIVACY_POLICY");

  return (
    <main className="w-full max-w-[48rem] mx-auto px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">
        {doc?.title ?? "Privacy Policy"}
      </h1>

      <HtmlContent html={doc?.body ?? null} />
    </main>
  );
}
