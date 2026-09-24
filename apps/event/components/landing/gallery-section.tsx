"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { GALLERY_POSITIONS, GalleryPosition, gallerySection } from "@/constants/gallery-section";
import { useGetPublicGalleryImagesQuery } from "@/store/api/eventApi";
import { Skeleton } from "@workspace/ui/components/skeleton";

const GAP = 20;
const DRAG_THRESHOLD = 50;

const STRIP_HEIGHT = Math.max(...GALLERY_POSITIONS.map((p) => p.h + p.offsetY));

export function getSlot(relPos: number): GalleryPosition | undefined {
    // relPos: -2 = far-left, -1 = left, 0 = center, 1 = right, 2 = far-right
    const slotIndex = relPos + 2; // maps -2..+2  →  0..4
    return GALLERY_POSITIONS[slotIndex];
}

export function GallerySection() {
    const { data, isLoading } = useGetPublicGalleryImagesQuery();
    const images = data ?? [];
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (images.length > 0) {
            setActiveIndex(Math.floor(images.length / 2));
        }
    }, [images.length]);

    function getTranslateX(active: number): number | undefined {
        let offset = 0;
        for (let i = 0; i < active; i++) {
            const relPos = i - active;
            if (Math.abs(relPos) <= 2) offset += getSlot(relPos)?.w || 0;
            offset += GAP;
        }
        offset += (GALLERY_POSITIONS[2]?.w ?? 0) / 2;
        return offset;
    }

    const translateX = getTranslateX(activeIndex);

    // ── Drag / swipe ──────────────────────────────────────────────────────────
    const dragStartX = useRef<number | null>(null);
    const didDrag = useRef(false);

    const onPointerDown = (e: React.PointerEvent) => {
        dragStartX.current = e.clientX;
        didDrag.current = false;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: React.PointerEvent) => {
        if (dragStartX.current !== null && Math.abs(e.clientX - dragStartX.current) > 8)
            didDrag.current = true;
    };

    const onPointerUp = (e: React.PointerEvent) => {
        if (dragStartX.current === null) return;
        const diff = e.clientX - dragStartX.current;
        if (Math.abs(diff) >= DRAG_THRESHOLD) {
            if (diff < 0) setActiveIndex((i) => Math.min(i + 1, images.length - 1));
            else setActiveIndex((i) => Math.max(i - 1, 0));
        }
        dragStartX.current = null;
    };

    return (
        <section
            id="our-gallery"
            className="w-full py-6 sm:py-12 lg:py-16"
        >
            <div className="max-w-[80rem] mx-auto px-6 flex flex-col items-center gap-10">
                {
                    isLoading ? (
                        <div className="flex gap-4 overflow-hidden">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <Skeleton
                                    key={i}
                                    className="shrink-0 w-[220px] h-[320px] rounded-sm"
                                />
                            ))}
                        </div>
                    ) :
                        images.length > 0 &&
                        (<>
                            {/* Header */}
                            <div className="text-center flex flex-col gap-1">
                                <RevealWrapper>
                                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                                        {gallerySection.label}
                                    </p>
                                </RevealWrapper>
                                <RevealWrapper>
                                    <h2 className="scroll-m-20 text-3xl md:text-4xl font-serif font-normal tracking-tight">
                                        {gallerySection.heading}
                                    </h2>
                                </RevealWrapper>
                            </div>

                            {/* ── Slider — drag the strip or click a side image to bring it center ── */}
                            <div className="w-full">
                                {/* Viewport — clips, no scrollbar */}
                                <div
                                    className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
                                    style={{ height: `${STRIP_HEIGHT}px` }}
                                    onPointerDown={onPointerDown}
                                    onPointerMove={onPointerMove}
                                    onPointerUp={onPointerUp}
                                    onPointerCancel={() => { dragStartX.current = null; }}
                                >
                                    {/* Track — shifted so activeIndex is always horizontally centered */}
                                    <div
                                        className="flex items-start transition-transform duration-500 ease-in-out"
                                        style={{
                                            gap: `${GAP}px`,
                                            transform: `translateX(calc(50% - ${translateX}px))`,
                                        }}
                                    >
                                        {images.map((image, index) => {
                                            const relPos = index - activeIndex;
                                            const hidden = Math.abs(relPos) > 2;
                                            const slot = getSlot(relPos) || { w: 0, h: 0, offsetY: 0, opacity: 0 };
                                            const isActive = relPos === 0;

                                            return (
                                                <div
                                                    key={index}
                                                    onClick={() => { if (!didDrag.current) setActiveIndex(index); }}
                                                    className="shrink-0 overflow-hidden rounded-sm shadow-lg transition-all duration-500 ease-in-out"
                                                    style={{
                                                        width: hidden ? 0 : `${slot.w}px`,
                                                        height: hidden ? 0 : `${slot.h}px`,
                                                        opacity: hidden ? 0 : slot.opacity,
                                                        marginTop: hidden ? 0 : `${slot.offsetY}px`,
                                                        cursor: isActive ? "grab" : "pointer",
                                                    }}
                                                >
                                                    <Image
                                                        src={image.url}
                                                        alt="Gallery image"
                                                        width={400}
                                                        height={500}
                                                        className="w-full h-full object-cover pointer-events-none"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Dot indicators */}
                            <div className="flex gap-2 items-center">
                                {images.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveIndex(i)}
                                        aria-label={`Go to image ${i + 1}`}
                                        className={`rounded-full transition-all duration-300 ${i === activeIndex
                                            ? "w-6 h-1.5 bg-[#1e2a6e]"
                                            : "w-1.5 h-1.5 bg-[#1e2a6e]/30"
                                            }`}
                                    />
                                ))}
                            </div>

                        </>)
                }

            </div>
        </section>
    );
}