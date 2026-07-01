"use client";

import React, { useState, useCallback, useEffect } from "react";

// Types

interface Testimonial {
    id: number;
    rating: number;
    review: string;
    reviewer: string;
}

// Data─

const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        rating: 5,
        review:
            "AD Travel made our Nepal trip absolutely unforgettable. From the moment we landed in Kathmandu, everything was perfectly arranged. The guide was knowledgeable and the views of the Himalayas were breathtaking.",
        reviewer: "Anita Sharma",
    },
    {
        id: 2,
        rating: 5,
        review:
            "Exceptional service for our family pilgrimage. The team handled all permits, accommodations, and transportation seamlessly. Will definitely book through AD Travel again.",
        reviewer: "Rajesh Hamal",
    },
    {
        id: 3,
        rating: 5,
        review:
            "The Everest Base Camp trek was a dream come true. AD Travel provided excellent gear, experienced guides, and ensured our safety throughout the journey. Highly recommended!",
        reviewer: "Emily Watson",
    },
    {
        id: 4,
        rating: 5,
        review:
            "Booked a last-minute flight and hotel through AD Travel. The process was smooth, the prices were competitive, and the customer support was available 24/7. Truly impressed.",
        reviewer: "Sarah Chen",
    },
    {
        id: 5,
        rating: 5,
        review:
            "Nepal's cultural heritage tour with AD Travel was eye-opening. From Bhaktapur to Lumbini, every detail was curated with care. The local food experiences were a highlight!",
        reviewer: "Marcus Webb",
    },
];

// Star Rating

function StarRating({ count }: { count: number }): React.ReactElement {
    return (
        <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg
                    key={i}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={i < count ? "#F5A623" : "#D1D5DB"}
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 md:w-5 md:h-5"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

// Decorative SVG Icons

function PlaneIcon(): React.ReactElement {
    return (
        <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-10 md:h-10 lg:w-12 lg:h-12">
            <path
                d="M6 24L20 16l2-10 4 2-2 10 10 6-1 4-11-3-3 8-4-1 1-8-10-3 1-4z"
                stroke="#C4A882"
                strokeWidth="1.5"
                strokeLinejoin="round"
                fill="none"
                opacity="0.6"
            />
        </svg>
    );
}

function LuggageIcon(): React.ReactElement {
    return (
        <svg width="32" height="36" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-6 md:w-8 md:h-10 lg:w-10 lg:h-12">
            <rect x="8" y="14" width="28" height="32" rx="3" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <path d="M15 14V10a7 7 0 0114 0v4" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <line x1="22" y1="20" x2="22" y2="40" stroke="#C4A882" strokeWidth="1.5" opacity="0.5" />
            <line x1="8" y1="28" x2="36" y2="28" stroke="#C4A882" strokeWidth="1.5" opacity="0.5" />
            <circle cx="11" cy="47" r="3" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <circle cx="33" cy="47" r="3" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
        </svg>
    );
}

function CameraIcon(): React.ReactElement {
    return (
        <svg width="32" height="28" viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-5 md:w-10 md:h-8 lg:w-12 lg:h-10">
            <rect x="2" y="10" width="44" height="28" rx="4" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <circle cx="24" cy="24" r="8" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <path d="M16 10l4-8h8l4 8" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.5" />
            <circle cx="38" cy="16" r="2" fill="#C4A882" opacity="0.5" />
        </svg>
    );
}

function GlobeIcon(): React.ReactElement {
    return (
        <svg width="32" height="32" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-9 md:h-9 lg:w-11 lg:h-11">
            <circle cx="22" cy="20" r="14" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.7" />
            <ellipse cx="22" cy="20" rx="6" ry="14" stroke="#C4A882" strokeWidth="1.5" fill="none" opacity="0.7" />
            <line x1="8" y1="20" x2="36" y2="20" stroke="#C4A882" strokeWidth="1.5" opacity="0.7" />
            <path d="M22 34 C18 38 18 44 22 44 C26 44 26 38 22 34Z" fill="#F5A623" opacity="0.8" />
            <circle cx="22" cy="32" r="3" fill="#F5A623" opacity="0.9" />
        </svg>
    );
}

// Testimonial Card

function TestimonialCard({ testimonial }: { testimonial: Testimonial }): React.ReactElement {
    return (
        <div
            className="flex flex-col justify-between bg-white w-full max-w-[360px] min-h-[220px] h-auto gap-4 pt-4 pr-8 pb-4 pl-8 rounded-lg border-[0.5px] border-white/90 shadow-[0_2px_16px_rgba(0,0,0,0.07)]"
        >
            {/* Top: stars + review */}
            <div>
                <StarRating count={testimonial.rating} />
                <p
                    className="mt-3 leading-relaxed"
                    style={{
                        color: "#4A4A6A",
                        fontSize: "clamp(0.85rem, 1.5vw, 0.95rem)",
                        lineHeight: 1.7,
                    }}
                >
                    {testimonial.review}
                </p>
            </div>

            {/* Bottom: reviewer name */}
            <h4
                className="font-extrabold"
                style={{ color: "#1a1a4e", fontSize: "clamp(1.1rem, 2vw, 1.35rem)" }}
            >
                {testimonial.reviewer}
            </h4>
        </div>
    );
}

// Main Section─

export default function TestimonialsSection(): React.ReactElement {
    const [startIndex, setStartIndex] = useState<number>(0);
    const [visibleCount, setVisibleCount] = useState<number>(3);

    // Use effect to determine visible count based on window width (client-side only)
    useEffect(() => {
        const updateCount = () => {
            const width = window.innerWidth;
            if (width < 640) setVisibleCount(1);
            else if (width < 1024) setVisibleCount(2);
            else setVisibleCount(3);
        };
        updateCount();
        window.addEventListener('resize', updateCount);
        return () => window.removeEventListener('resize', updateCount);
    }, []);

    const canPrev = startIndex > 0;
    const canNext = startIndex + visibleCount < TESTIMONIALS.length;

    const handlePrev = useCallback((): void => {
        setStartIndex((i) => Math.max(i - 1, 0));
    }, []);

    const handleNext = useCallback((): void => {
        setStartIndex((i) => Math.min(i + 1, TESTIMONIALS.length - visibleCount));
    }, [visibleCount]);

    const visibleTestimonials = TESTIMONIALS.slice(startIndex, startIndex + visibleCount);

    return (
        <section
            className="relative w-full overflow-hidden px-4 md:px-6 lg:px-10 py-10 md:py-14"
            style={{
                background: "linear-gradient(180deg, #FEF5E6 0%, #C7B393 65.45%, #FEF5E6 100%)",
                minHeight: "400px",
            }}
        >
            {/* Decorative icons */}
            <div className="absolute top-4 md:top-6 left-4 md:left-8 pointer-events-none opacity-60 md:opacity-100">
                <PlaneIcon />
            </div>
            <div className="absolute top-3 md:top-4 right-4 md:right-10 pointer-events-none opacity-60 md:opacity-100">
                <LuggageIcon />
            </div>
            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-8 pointer-events-none opacity-60 md:opacity-100">
                <GlobeIcon />
            </div>
            <div className="absolute bottom-4 md:bottom-8 right-4 md:right-10 pointer-events-none opacity-60 md:opacity-100">
                <CameraIcon />
            </div>

            {/* Header row */}
            <div className="flex items-start justify-between mb-6 md:mb-8 max-w-[80rem] mx-auto">
                {/* Left: title + subtitle */}
                <div className="pl-0 md:pl-6">
                    <h2
                        className="font-extrabold mb-2"
                        style={{ color: "#1a1a4e", fontSize: "clamp(1.4rem, 3vw, 2rem)", lineHeight: 1.2 }}
                    >
                        We&apos;re Trusted by Travellers
                    </h2>
                    <p className="text-sm md:text-base" style={{ color: "#7A6A52" }}>
                        Real memories. Real moments. Here are some of our favourite reviews.
                    </p>
                </div>

                {/* Right: prev / next arrows */}
                <div className="flex gap-2 mt-1 flex-shrink-0">
                    <button
                        onClick={handlePrev}
                        disabled={!canPrev}
                        aria-label="Previous reviews"
                        className="flex items-center justify-center rounded-lg transition-opacity"
                        style={{
                            width: "36px",
                            height: "36px",
                            border: "1.5px solid #E8A020",
                            background: "transparent",
                            color: "#E8A020",
                            opacity: canPrev ? 1 : 0.35,
                            cursor: canPrev ? "pointer" : "not-allowed",
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M10 3L5 8l5 5" stroke="#E8A020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={!canNext}
                        aria-label="Next reviews"
                        className="flex items-center justify-center rounded-lg transition-opacity"
                        style={{
                            width: "36px",
                            height: "36px",
                            border: "1.5px solid #E8A020",
                            background: "transparent",
                            color: "#E8A020",
                            opacity: canNext ? 1 : 0.35,
                            cursor: canNext ? "pointer" : "not-allowed",
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M6 3l5 5-5 5" stroke="#E8A020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Body: rating block + cards */}
            <div className="max-w-[80rem] mx-auto flex justify-end">
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-stretch">

                {/* Left rating block */}
                <div
                    className="flex flex-row md:flex-col items-center md:items-start justify-center md:justify-end flex-shrink-0 pb-0 md:pb-4 gap-3 md:gap-0 md:w-[140px]"
                >
                    <span
                        className="font-medium md:mb-2"
                        style={{ color: "#7A6A52", fontSize: "clamp(0.8rem, 1.2vw, 0.9rem)" }}
                    >
                        Excellent
                    </span>
                    <div className="flex gap-1 md:mb-2">
                        {[1, 2, 3, 4].map((i) => (
                            <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#F5A623" className="w-4 h-4 md:w-5 md:h-5">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        ))}
                    </div>
                    <span className="text-xs md:text-sm" style={{ color: "#7A6A52" }}>4.6 out of 5</span>
                </div>

                {/* Cards — responsive grid */}
                <div className="flex gap-4 md:gap-5 flex-1 w-full">
                    {visibleTestimonials.map((t) => (
                        <TestimonialCard key={t.id} testimonial={t} />
                    ))}
                </div>
                </div>
            </div>
        </section>
    );
}