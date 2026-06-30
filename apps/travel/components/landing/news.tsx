"use client";

import { Card, CardContent } from "@workspace/ui/components/card";
import Image from "next/image";
import React from "react";

interface FeaturedArticle {
    imageAlt: string;
    title: string;
    excerpt: string;
    href?: string;
}

interface SideArticle {
    id: number;
    imageAlt: string;
    title: string;
    date: string;
    href?: string;
}


const FEATURED: FeaturedArticle = {
    imageAlt: "Times Square at night",
    title: "Lorem Ipsum Dolor Sit Amet Consectetur. Pretium Velit.",
    excerpt:
        "Lorem ipsum dolor sit amet consectetur. Vulputate aliquet ipsum lectus aliquam.",
};

const SIDE_ARTICLES: SideArticle[] = [
    {
        id: 1,
        imageAlt: "Snow-covered mountain aerial view",
        title: "Enjoy the sensation on top of a cool mountain with beautiful",
        date: "10 February, 2024",
    },
    {
        id: 2,
        imageAlt: "Desert sunset landscape",
        title: "The desert is the most interesting place on the face",
        date: "21 February, 2024",
    },
    {
        id: 3,
        imageAlt: "Forest path through tall green trees",
        title: "Feel Adventurous In The Wild In The Forest",
        date: "24 February, 2024",
    },
];

// ─── Read More Button ─────────────────────────────────────────────────────────

function ReadMore({ href = "#" }: { href?: string }) {
    return (
        <a
            href={href}
            className="text-sm font-semibold hover:opacity-80 transition-opacity"
            style={{ color: "#e07b00" }}
        >
            Read More
        </a>
    );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function LatestNewsSection() {
    /**
     * Overlap mechanic:
     *   heroHeight  = 480 px
     *   cardOverlap = 120 px  ← how many px of the card sit ON TOP of the image
     *
     * The left column wrapper is position:relative with no explicit height.
     * The hero image is rendered normally (480 px).
     * The card is absolute-positioned so its TOP edge = heroHeight − cardOverlap.
     * A transparent spacer below the image fills the remaining card height so the
     * column doesn't collapse and the right column aligns properly.
     */
    const HERO_HEIGHT = 480; // px
    const CARD_OVERLAP = 120; // px card peeks under image

    // Estimated card height (title ~2 lines + excerpt ~2 lines + button + padding)
    // 48px top pad + ~56px title + 12px gap + ~40px excerpt + 16px gap + 24px btn + 24px bottom = ~220px
    const EST_CARD_HEIGHT = 224;

    const spacerHeight = EST_CARD_HEIGHT - CARD_OVERLAP; // 104 px

    return (
        <section className="w-full max-w-[1280px] mx-auto px-4 md:px-6 py-8 md:py-12">
            {/* ── Heading ── */}
            <h2
                className="font-bold leading-tight mb-8 md:mb-10"
                style={{
                    color: "#1a1a4e",
                    fontSize: "clamp(1.4rem, 3vw, 2.25rem)",
                    maxWidth: "620px",
                    lineHeight: 1.22,
                }}
            >
                Look For The Latest News About Your Tourist Destination
            </h2>

            {/* ── Two-column layout ── */}
            <div className="flex flex-col lg:flex-row gap-8 md:gap-8 items-start">
                {/* LEFT: Featured hero + overlapping card */}
                <div
                    className="relative w-full lg:w-[calc(55%-16px)] flex-shrink-0"
                >
                    {/* Hero image */}
                    <div
                        className="w-full overflow-hidden rounded-2xl relative"
                        style={{ height: `clamp(240px, 50vw, ${HERO_HEIGHT}px)` }}
                    >
                        <Image
                            src="/images/news1.png"
                            alt={FEATURED.imageAlt}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Overlapping white card - hidden on mobile, shown on lg+ */}
                    <Card
                        className="hidden lg:block absolute left-4 right-4 rounded-2xl border-0"
                        style={{
                            top: `${HERO_HEIGHT - CARD_OVERLAP}px`,
                            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                            background: "rgba(255,255,255,0.97)",
                            backdropFilter: "blur(6px)",
                        }}
                    >
                        <CardContent className="p-6">
                            <h3
                                className="font-extrabold leading-snug mb-3"
                                style={{
                                    color: "#1a1a4e",
                                    fontSize: "1.15rem",
                                    lineHeight: 1.35,
                                }}
                            >
                                {FEATURED.title}
                            </h3>
                            <p
                                className="text-sm leading-relaxed mb-4"
                                style={{ color: "#8a8a9a" }}
                            >
                                {FEATURED.excerpt}
                            </p>
                            <ReadMore />
                        </CardContent>
                    </Card>

                    {/* Mobile card below hero (non-overlapping, natural flow) */}
                    <Card
                        className="lg:hidden rounded-2xl border-0 mt-4"
                        style={{
                            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                            background: "rgba(255,255,255,0.97)",
                        }}
                    >
                        <CardContent className="p-5 md:p-6">
                            <h3
                                className="font-extrabold leading-snug mb-3"
                                style={{
                                    color: "#1a1a4e",
                                    fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                                    lineHeight: 1.35,
                                }}
                            >
                                {FEATURED.title}
                            </h3>
                            <p
                                className="text-sm leading-relaxed mb-4"
                                style={{ color: "#8a8a9a" }}
                            >
                                {FEATURED.excerpt}
                            </p>
                            <ReadMore />
                        </CardContent>
                    </Card>

                    {/* Spacer so the column height accommodates the hanging card */}
                    <div className="hidden lg:block" style={{ height: `${spacerHeight}px` }} aria-hidden="true" />
                </div>

                {/* RIGHT: Side article list */}
                <div className="w-full lg:flex-1 flex flex-col gap-5">
                    {SIDE_ARTICLES.map((article) => {
                        const imgSrc = `/images/news${article.id + 1}.png`;

                        return (
                            <div key={article.id} className="flex gap-3 md:gap-4 items-start">
                                {/* Thumbnail */}
                                <div
                                    className="flex-shrink-0 overflow-hidden rounded-xl relative"
                                    style={{ width: "clamp(80px, 20vw, 190px)", height: "clamp(64px, 16vw, 150px)" }}
                                >
                                    <Image
                                        src={imgSrc}
                                        alt={article.imageAlt}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Text content */}
                                <div className="flex flex-col pt-0 md:pt-1">
                                    <h4
                                        className="font-bold leading-snug mb-2"
                                        style={{
                                            color: "#1a1a4e",
                                            fontSize: "clamp(0.8rem, 2vw, 1rem)",
                                            lineHeight: 1.38,
                                            maxWidth: "260px",
                                        }}
                                    >
                                        {article.title}
                                    </h4>
                                    <p
                                        className="text-xs md:text-sm mb-3"
                                        style={{ color: "#8a8a9a" }}
                                    >
                                        {article.date}
                                    </p>
                                    <ReadMore href={article.href} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}