import { Suspense } from "react"
import type { Metadata } from "next"
import { PoliciesSection } from "@/components/kirtan-saanjh/policies-section"
import { Spinner } from "@workspace/ui/components/spinner"

export const metadata: Metadata = {
  title: "Policies & Agreements | Kirtan Saanjh",
  description:
    "Review the Terms & Conditions, Privacy Policy, Volunteer Agreement, and Media Consent Policy for Kirtan Saanjh.",
}

function PoliciesFallback() {
  return (
    <div className="min-h-screen bg-[#0D1F3C] flex items-center justify-center">
      <Spinner />
    </div>
  )
}

export default function PoliciesPage() {
  return (
    <Suspense fallback={<PoliciesFallback />}>
      <PoliciesSection />
    </Suspense>
  )
}
