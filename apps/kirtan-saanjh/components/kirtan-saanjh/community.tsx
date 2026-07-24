"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { BookmarkIcon, ClockIcon, ExternalLinkIcon } from "lucide-react";
import ScrollOrnament from "./scroll-ornament";
import { useGetCommunityUpdatesQuery, useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

interface CommunityContent {
    label?: string;
    title?: string;
    description?: string;
    defaultImage?: string;
}

interface CommunityUpdate {
    id: string;
    title: string;
    body: string;
    tag: string;
    image: string | null;
    externalUrl: string | null;
}

function getYouTubeVideoId(url: string): string | null {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /^([a-zA-Z0-9_-]{11})$/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match?.[1]) return match[1];
    }
    return null;
}

function getTikTokEmbedUrl(url: string): string | null {
    const match = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/);
    if (match) return `https://www.tiktok.com/embed/v2/${match[1]}`;
    return null;
}

function getVideoEmbedUrl(url: string): { type: "youtube"; videoId: string } | { type: "tiktok"; embedUrl: string } | null {
    const videoId = getYouTubeVideoId(url);
    if (videoId) return { type: "youtube", videoId };
    const tiktok = getTikTokEmbedUrl(url);
    if (tiktok) return { type: "tiktok", embedUrl: tiktok };
    return null;
}

let ytPlayerCounter = 0;

function createYouTubePlayer(containerId: string, videoId: string): Promise<any> {
    return new Promise((resolve) => {
        function init() {
            const player = new (window as any).YT.Player(containerId, {
                videoId,
                height: "100%",
                width: "100%",
                playerVars: {
                    autoplay: 1,
                    controls: 0,
                    loop: 1,
                    playlist: videoId,
                    mute: 1,
                    playsinline: 1,
                    rel: 0,
                    modestbranding: 1,
                    iv_load_policy: 3,
                    fs: 0,
                    disablekb: 1,
                    cc_load_policy: 0,
                },
                events: {
                    onReady: (event: any) => {
                        event.target.mute();
                        event.target.playVideo();
                        resolve(player);
                    },
                },
            });
        }

        if (typeof (window as any).YT?.Player === "function") {
            init();
            return;
        }

        const existing = document.querySelector<HTMLScriptElement>(
            'script[src="https://www.youtube.com/iframe_api"]'
        );
        if (!existing) {
            const tag = document.createElement("script");
            tag.src = "https://www.youtube.com/iframe_api";
            document.head.appendChild(tag);
        }

        const orig = (window as any).onYouTubeIframeAPIReady;
        (window as any).onYouTubeIframeAPIReady = () => {
            orig?.();
            init();
        };
    });
}

function YouTubeAutoPlayer({ videoId }: { videoId: string }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<any>(null);
    const instanceId = `yt-player-${++ytPlayerCounter}`;

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.id = instanceId;
        }

        createYouTubePlayer(instanceId, videoId).then((player) => {
            playerRef.current = player;
        });

        return () => {
            if (playerRef.current && typeof playerRef.current.destroy === "function") {
                playerRef.current.destroy();
                playerRef.current = null;
            }
        };
    }, [videoId, instanceId]);

    return <div ref={containerRef} className="absolute inset-0 w-full h-full [&_iframe]:pointer-events-none [&_iframe]:w-full [&_iframe]:h-full" />;
}

function UpdateCard({ update }: { update: CommunityUpdate }): React.ReactElement {
    const embed = update.image ? getVideoEmbedUrl(update.image) : null;

    return (
        <div className="relative overflow-hidden rounded-[42.5px] bg-black/20 pt-11 w-[85vw] md:w-[353.6px] h-[374px]"
            style={{
                boxShadow: "0 2.55px 17px 0 rgba(0,0,0,0.4)",
            }}>
            {embed ? (
                embed.type === "youtube" ? (
                    <YouTubeAutoPlayer videoId={embed.videoId} />
                ) : (
                    <iframe
                        src={embed.embedUrl}
                        className="absolute inset-0 w-full h-full"
                        style={{ objectFit: "cover" }}
                        allow="autoplay; encrypted-media"
                        title={update.title}
                    />
                )
            ) : (
                <Image
                    src={update.image || "/kirtan-saanjh/mountains.jpg"}
                    alt={update.title}
                    fill
                    className="object-cover object-center"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />

            <div className="absolute top-0 left-0 right-0 p-5 z-10">
                <h3 className="text-white font-semibold text-sm leading-snug mb-1.5">
                    {update.title}
                </h3>
                <p className="text-white/75 text-xs leading-relaxed">
                    {update.body}
                </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 z-10">
                <div className="flex items-center gap-1.5">
                    <ClockIcon size={12} className="text-white/60" />
                    <span className="text-white/70 text-[0.65rem] font-semibold tracking-widest uppercase">
                        {update.tag}
                    </span>
                </div>
                {update.externalUrl ? (
                    <a href={update.externalUrl} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                        <ExternalLinkIcon size={15} />
                    </a>
                ) : (
                    <button className="text-white/60 hover:text-white transition-colors">
                        <BookmarkIcon size={15} />
                    </button>
                )}
            </div>
        </div>
    );
}

export default function KirtanCommunitySection(): React.ReactElement {
    const [activeDot, setActiveDot] = useState<number>(0);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const { data, isLoading } = useGetCommunityUpdatesQuery();
    const { data: sectionContent } = useGetSectionContentQuery("community");
    const sc = (sectionContent?.data ?? {}) as CommunityContent;

    const updates: CommunityUpdate[] = data?.results || [];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = cardRefs.current.findIndex(
                            (ref) => ref === entry.target
                        );
                        if (index !== -1) setActiveDot(index);
                    }
                });
            },
            { threshold: 0.6 }
        );

        cardRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, [updates.length]);

    function scrollToCard(index: number) {
        cardRefs.current[index]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start",
        });
    }

    return (
        <section className="w-full px-6 md:px-16 pt-12" style={{ backgroundColor: "#0D1F3C" }}>

            <div className="relative flex items-start w-full mb-8">
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2">
                    <ScrollOrnament />
                </div>
                <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2">
                    <ScrollOrnament flip />
                </div>
                <div className="px-4 sm:ml-14 sm:text-left text-center">
                    <p className="text-[0.65rem] font-bold tracking-[0.22em] uppercase text-white/50 mb-2">
                        {sc.label || "From the Community"}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-semibold text-white leading-tight mb-3">
                        {sc.title || "Monthly updates & activities"}
                    </h2>
                    <p className="text-white/65 text-sm md:text-base leading-relaxed max-w-2xl">
                        {sc.description || "A running log of what the community has been up to — swap these in as each month unfolds."}
                    </p>
                </div>
            </div>

            <div className="flex flex-row md:justify-between gap-4 md:gap-5 mb-8 overflow-x-auto snap-x snap-mandatory scroll-smooth sm:ml-14 sm:pr-14" style={{ minHeight: "300px" }}>
                {isLoading ? (
                    <div className="flex flex-row gap-4 md:gap-5">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-[85vw] md:w-[353.6px] h-[374px] rounded-[42.5px] bg-white/5 animate-pulse flex-shrink-0" />
                        ))}
                    </div>
                ) : updates.length === 0 ? (
                    <div className="flex items-center justify-center w-full py-20">
                        <p className="text-white/50 text-sm">No updates yet. Check back soon.</p>
                    </div>
                ) : (
                    updates.map((u, i) => (
                        <div
                            key={u.id}
                            ref={(el) => { cardRefs.current[i] = el; }}
                            className="snap-start flex-shrink-0"
                        >
                            <UpdateCard update={u} />
                        </div>
                    ))
                )}
            </div>

            {updates.length > 1 && (
                <div className="flex justify-center items-center gap-3">
                    {updates.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => scrollToCard(i)}
                            className={`rounded-full transition-all ${activeDot === i
                                ? "w-3 h-3 bg-white/70"
                                : "w-2.5 h-2.5 border border-white/40 bg-transparent"
                                }`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
