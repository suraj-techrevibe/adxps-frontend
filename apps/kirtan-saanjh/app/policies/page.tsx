import { Suspense } from "react"
import type { Metadata } from "next"
import { PoliciesSection } from "@/components/kirtan-saanjh/policies-section"
import { Spinner } from "@workspace/ui/components/spinner"
import { POLICIES, textToHtml } from "@/constants/policies"
import type { PolicyTab } from "@/constants/policies"

export const metadata: Metadata = {
  title: "Policies & Agreements | Kirtan Saanjh",
  description:
    "Review the Terms & Conditions, Privacy Policy, Volunteer Agreement, and Media Consent Policy for Kirtan Saanjh.",
}

async function fetchSiteContent(scope: string, type: string): Promise<string | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_DOMAIN_API}/site-content/public/${scope}/${type}`,
      { next: { revalidate: 60 } }
    )
    if (!res.ok) return null
    const json = (await res.json()) as { body?: string }
    return json?.body ?? null
  } catch {
    return null
  }
}

function staticTabFromPolicy(policy: {
  id: string
  label: string
  effectiveDate: string
  sections: { title: string; content: string }[]
}): PolicyTab {
  return {
    id: policy.id,
    label: policy.label,
    effectiveDate: policy.effectiveDate,
    sections: policy.sections.map((section) => ({
      title: section.title,
      html: textToHtml(section.content),
    })),
  }
}

async function getTabs(): Promise<PolicyTab[]> {
  const [termsHtml, privacyHtml] = await Promise.all([
    fetchSiteContent("KIRTAN_SAANJH", "TERMS_OF_SERVICE"),
    fetchSiteContent("KIRTAN_SAANJH", "PRIVACY_POLICY"),
  ])

  const dynamicTabs: PolicyTab[] = [
    {
      id: "terms",
      label: "Terms & Conditions",
      effectiveDate: POLICIES.find((p) => p.id === "terms")?.effectiveDate ?? "",
      sections: [{ title: "", html: termsHtml ?? "" }],
    },
    {
      id: "privacy",
      label: "Privacy Policy",
      effectiveDate: POLICIES.find((p) => p.id === "privacy")?.effectiveDate ?? "",
      sections: [{ title: "", html: privacyHtml ?? "" }],
    },
  ]

  const staticTabs = POLICIES.filter((p) => p.id !== "terms" && p.id !== "privacy").map(staticTabFromPolicy)

  return [...dynamicTabs, ...staticTabs]
}

function PoliciesFallback() {
  return (
    <div className="min-h-screen bg-[#0D1F3C] flex items-center justify-center">
      <Spinner />
    </div>
  )
}

export default async function PoliciesPage() {
  const tabs = await getTabs()

  return (
    <Suspense fallback={<PoliciesFallback />}>
      <PoliciesSection tabs={tabs} />
    </Suspense>
  )
}
