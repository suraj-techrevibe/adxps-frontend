"use client"

import { useEffect, useRef } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, FileText } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { HtmlContent } from "@workspace/ui/components/html-content"
import { PolicyTab } from "@/constants/policies"

interface PoliciesSectionProps {
  tabs: PolicyTab[]
}

export function PoliciesSection({ tabs }: PoliciesSectionProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const activeId = searchParams.get("tab") || tabs[0]?.id
  const activePolicy = tabs.find((p) => p.id === activeId) ?? tabs[0]
  const contentRef = useRef<HTMLDivElement>(null)

  function handleTabClick(id: string) {
    router.push(`/policies?tab=${id}`, { scroll: false })
  }

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" })
  }, [activeId])

  return (
    <div className="min-h-screen bg-[#0D1F3C]">
      {/* Hero */}
      <section className="relative w-full overflow-hidden pt-18 pb-12 md:pb-20">
        <div className="absolute inset-0">
          <Image
            src="/kirtan-saanjh/hero.jpg"
            alt=""
            fill
            className="object-cover object-[center_30%]"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-[rgba(13,31,60,0.85)]" />

        <div className="relative z-10 flex flex-col items-center px-6 md:px-16 pt-10">
          <Link
            href="/"
            className="self-start flex items-center gap-1.5 text-[#D4AF6A] hover:text-[#F7941E] transition-colors mb-4 text-sm font-semibold"
          >
            <ChevronLeft className="size-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-full bg-[#D4AF6A]/20 flex items-center justify-center">
              <FileText className="size-5 text-[#D4AF6A]" />
            </div>
          </div>

          <h1
            className="text-center font-serif text-[#E8C56A] font-bold leading-[1.1] tracking-[0.02em] mb-2"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", textShadow: "0 2px 20px rgba(212,175,106,0.4)" }}
          >
            Policies &amp; Agreements
          </h1>

          <p className="text-center text-white/70 max-w-2xl text-sm md:text-base leading-relaxed">
            Please review our policies, terms, and agreements that govern your participation
            in Kirtan Saanjh programs and events.
          </p>

          <div className="mt-6 flex items-center gap-2">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#D4AF6A]" />
            <span className="text-[#D4AF6A] text-xs tracking-[0.15em] uppercase font-semibold">
              Effective {activePolicy?.effectiveDate}
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#D4AF6A]" />
          </div>
        </div>
      </section>

      {/* Ribbon Tabs */}
      <div className="sticky top-0 z-20 bg-[#0D1F3C] border-b border-[#D4AF6A]/20">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <nav className="flex justify-center overflow-x-auto gap-1 py-3 scrollbar-none" style={{ scrollbarWidth: "none" }}>
            {tabs.map((policy) => (
              <button
                key={policy.id}
                onClick={() => handleTabClick(policy.id)}
                className={cn(
                  "relative whitespace-nowrap px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 rounded-full flex-shrink-0",
                  activeId === policy.id
                    ? "bg-[#D4AF6A] text-[#0D1F3C] shadow-lg shadow-[#D4AF6A]/20"
                    : "text-white/60 hover:text-white/90 hover:bg-white/5",
                )}
              >
                {policy.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="max-w-4xl mx-auto px-6 md:px-8 py-10 md:py-16">
        {activePolicy ? (
          <div className="space-y-8">
            {activePolicy.sections.map((section, i) => (
              <div
                key={i}
                className="bg-white/[0.03] border border-[#D4AF6A]/10 rounded-xl p-6 md:p-8 hover:border-[#D4AF6A]/20 transition-colors"
              >
                {section.title && (
                  <h2 className="text-[#E8C56A] font-serif text-lg md:text-xl font-semibold mb-4">
                    {section.title}
                  </h2>
                )}
                <div className="text-white/70 text-sm md:text-base leading-relaxed">
                  <HtmlContent html={section.html || null} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/70 text-sm">No policy selected.</p>
        )}
      </div>
    </div>
  )
}
