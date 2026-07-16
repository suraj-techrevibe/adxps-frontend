"use client";

/**
 * AdventureCallToAction.tsx
 *
 * Layout: [Left Gallery] [Center CTA] [Right Gallery]
 *
 * Each gallery is a 4-column CSS grid with a checkerboard pattern:
 * real images and empty placeholder boxes alternate like a chess board.
 * The top and bottom rows fade out (opacity) to create the floating effect.
 *
 * CELL PATTERN (L = image, E = empty ghost box):
 *
 *   Col:  A    B    C    D
 * Row 1:  E    L    E    L      ← top row fades out
 * Row 2:  L    E    L    E
 * Row 3:  E    L    E    L
 * Row 4:  L    E    L    E
 * Row 5:  E    L    E    L      ← bottom row fades out
 */

import Image from "next/image";
import React from "react";

// Single image cell

function ImgCell({ src, opacity = 1 }: { src: string | undefined; opacity?: number }) {
    if (!src) return <div style={{ aspectRatio: "4/3", width: "100%", opacity }} />;
    return (
        <div
            className="relative rounded-xl overflow-hidden"
            style={{ aspectRatio: "4/3", width: "100%", opacity }}
        >
            <Image src={src} alt="" fill className="object-cover" />
        </div>
    );
}

// Empty ghost cell

function EmptyCell() {
    return <div style={{ aspectRatio: "4/3", width: "100%" }} />;
}

// Gallery grid

interface GalleryProps {
    images: string[]; // length 10: [r1b, r1d, r2a, r2c, r3b, r3d, r4a, r4c, r5b, r5d]
}

function Gallery({ images }: GalleryProps) {
    const [r1b, r1d, r2a, r2c, r3b, r3d, r4a, r4c, r5b, r5d] = images;

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "10px",
                width: "100%",
                flexShrink: 0,
                paddingBottom: "40px",
            }}
        >
            {/* Row 1 — faded */}
            <EmptyCell />
            <ImgCell src={r1b} opacity={0.35} />
            <EmptyCell />
            <ImgCell src={r1d} opacity={0.35} />

            {/* Row 2 */}
            <ImgCell src={r2a} />
            <EmptyCell />
            <ImgCell src={r2c} />
            <EmptyCell />

            {/* Row 3 */}
            <EmptyCell />
            <ImgCell src={r3b} />
            <EmptyCell />
            <ImgCell src={r3d} />

            {/* Row 4 */}
            <ImgCell src={r4a} />
            <EmptyCell />
            <ImgCell src={r4c} />
            <EmptyCell />

            {/* Row 5 — faded */}
            <EmptyCell />
            <ImgCell src={r5b} opacity={0.35} />
            <EmptyCell />
            <ImgCell src={r5d} opacity={0.35} />
        </div>
    );
}

function MarqueeGallery({ images, direction }: { images: string[]; direction: "up" | "down" }) {
    return (
        <div className="overflow-hidden" style={{ height: "250px" }}>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    animation: `scroll-${direction} 25s linear infinite`,
                }}
            >
                <Gallery images={images} />
                <Gallery images={images} />
            </div>
        </div>
    );
}

// Main section

const LEFT_IMAGES = [
    "/adventure/adv-01.jpg",
    "/adventure/adv-02.jpg",
    "/adventure/adv-03.jpg",
    "/adventure/adv-04.jpg",
    "/adventure/adv-05.jpg",
    "/adventure/adv-06.jpg",
    "/adventure/adv-07.jpg",
    "/adventure/adv-08.jpg",
    "/adventure/adv-09.jpg",
    "/adventure/adv-10.jpg",
];
const RIGHT_IMAGES = [
    "/adventure/adv-03.jpg",
    "/adventure/adv-04.jpg",
    "/adventure/adv-05.jpg",
    "/adventure/adv-06.jpg",
    "/adventure/adv-07.jpg",
    "/adventure/adv-08.jpg",
    "/adventure/adv-09.jpg",
    "/adventure/adv-10.jpg",
    "/adventure/adv-11.jpg",
    "/adventure/adv-12.jpg",
];

export default function AdventureCallToAction() {
    return (
        <section
            className="w-full flex items-center justify-between gap-6 px-4 py-10 md:py-16 overflow-hidden"
            style={{  minHeight: "520px" }}
        >
            {/* Left Gallery — hidden on mobile/tablet */}
            <div className="hidden lg:block w-[280px] xl:w-[380px] flex-shrink-0">
                <MarqueeGallery images={LEFT_IMAGES} direction="up" />
            </div>

            {/* Center CTA */}
            <div className="flex-1 flex flex-col items-center justify-center text-center mx-auto max-w-xl px-4">
                <h2
                    className="font-bold mb-6 md:mb-8"
                    style={{
                        color: "#1a1a4e",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
                        lineHeight: 1.25,
                        maxWidth: "320px",
                    }}
                >
                    Ready to start your adventure?
                </h2>
                <button
                    className="rounded-lg font-medium text-white px-10 md:px-12 py-3 md:py-4 hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] md:min-w-[260px]"
                    style={{
                        background: "#E8A020",
                        fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                        letterSpacing: "0.01em",
                    }}
                >
                    Find your trip
                </button>
            </div>

            {/* Right Gallery — mirror, hidden on mobile/tablet */}
            <div className="hidden lg:block w-[280px] xl:w-[380px] flex-shrink-0">
                <MarqueeGallery images={RIGHT_IMAGES} direction="down" />
            </div>

            <style>{`
                @keyframes scroll-up {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(-50%); }
                }
                @keyframes scroll-down {
                    0% { transform: translateY(-50%); }
                    100% { transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}
