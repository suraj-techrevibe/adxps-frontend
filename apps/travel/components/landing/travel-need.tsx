"use client";

import React from "react";
import Image from "next/image";

// Types

type RingColor = "gold" | "purple" | "dark-purple";
type LabelPos = "bottom-left" | "bottom-right" | "right" | "top-right";

interface NeedNode {
    id: number;
    label: string;
    description: string;
    cx: number;
    cy: number;
    r: number;
    ring: RingColor;
    labelPos: LabelPos;
    labelWidth?: number;
}

// Data

const NODES: NeedNode[] = [
    {
        id: 1, label: "FLIGHT",
        description: "Domestic & international flight bookings at the best prices.",
        cx: 155, cy: 290, r: 52, ring: "dark-purple", labelPos: "bottom-right", labelWidth: 160,
    },
    {
        id: 2, label: "STAY",
        description: "Comfortable hotels, homestays, and resorts across Nepal.",
        cx: 380, cy: 130, r: 68, ring: "gold", labelPos: "bottom-right", labelWidth: 160,
    },
    {
        id: 3, label: "TOURS",
        description: "Curated tour packages from Everest to the Terai.",
        cx: 640, cy: 110, r: 56, ring: "purple", labelPos: "right", labelWidth: 160,
    },
    {
        id: 4, label: "VISA",
        description: "Hassle-free visa assistance and travel documentation support.",
        cx: 900, cy: 290, r: 60, ring: "gold", labelPos: "bottom-left", labelWidth: 160,
    },
    {
        id: 5, label: "GEAR",
        description: "Trekking gear rental and adventure equipment for your journey.",
        cx: 1130, cy: 270, r: 54, ring: "dark-purple", labelPos: "bottom-right", labelWidth: 160,
    },
];

const RING_COLORS_CSS: Record<RingColor, string> = {
    "gold": "linear-gradient(135deg, #C8860A, #F5A623)",
    "purple": "linear-gradient(135deg, #5B2FBE, #9B6FFF)",
    "dark-purple": "linear-gradient(135deg, #3A2070, #7A60B8)",
};

// Random divider colors (picked by index to stay consistent)
const DIVIDER_COLORS = ["#C8860A", "#5B2FBE", "#3A2070", "#F5A623", "#4EA8DE", "#E07B00"];

function NodeLabel({ node }: { node: NeedNode }): React.ReactElement {
    const { cx, cy, r, label, description, labelPos, labelWidth } = node;
    const [prefix, num] = label.split(" ");
    const W = labelWidth ?? 280;
    const H = 120;
    let x = cx, y = cy;
    if (labelPos === "bottom-right") { x = cx + 30; y = cy + r + 18; }
    else if (labelPos === "bottom-left") { x = cx - W - r - 14; y = cy + r * 0.1; }
    else if (labelPos === "top-right") { x = cx + r + 20; y = cy - r - H - 20; }
    else { x = cx + r + 20; y = cy - r * 0.6; }

    const dividerColor = DIVIDER_COLORS[node.id % DIVIDER_COLORS.length];

    return (
        <foreignObject x={x} y={y} width={W} height={H}>
            <div style={{ fontFamily: "inherit" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "3px" }}>
                    <span style={{ fontWeight: 800, fontSize: "14px", color: "#1a1a4e", letterSpacing: "0.03em" }}>{prefix}</span>
                    <span style={{ fontWeight: 800, fontSize: "14px", color: "#F5A623" }}>{num}</span>
                </div>
                <div style={{ height: "2px", width: "50px", background: dividerColor, marginBottom: "4px", opacity: 0.35 }} />
                <p style={{ fontSize: "11px", color: "#6B6B8A", lineHeight: 1.55, margin: 0 }}>{description}</p>
            </div>
        </foreignObject>
    );
}

// Desktop SVG infographic

const PATH_D = `
  M 155,290
  C 220,290 280,130 380,130
  C 430,80 590,70 640,110
  C 750,110 800,290 900,290
  C 960,340 1070,330 1130,270
  C 1200,270 1260,210 1300,170
`;

function DesktopInfographic(): React.ReactElement {
    return (
        <div className="w-full overflow-visible -ml-6 lg:-ml-12">
            <div className="relative" style={{ width: "100%", minWidth: "800px" }}>
                <svg
                    viewBox="0 0 1300 420"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: "100%", height: "auto", overflow: "visible" }}
                >
                    {/* Dotted sine-wave path */}
                    <path d={PATH_D} fill="none" stroke="#1a1a4e"
                        strokeWidth="2" strokeDasharray="5 7" opacity="0.35" />

                    {/* Airplane at end */}
                    <g transform="translate(1250, 140)">
                        <image
                            href="/images/plane.png"
                            width="60"
                            height="60"
                            transform="rotate(-30 30 30)"
                            opacity="0.5"
                        />
                    </g>

                    {/* Labels */}
                    {NODES.map((node) => (
                        <NodeLabel key={`label-${node.id}`} node={node} />
                    ))}
                </svg>

                {/* Icon overlay */}
                <div className="absolute inset-0 pointer-events-none">
                    {NODES.map((node) => (
                        <div
                            key={node.id}
                            className="absolute w-[76px] h-[76px] lg:w-[100px] lg:h-[100px] xl:w-48 xl:h-48"
                            style={{
                                left: `${(node.cx / 1300) * 100}%`,
                                top: `${(node.cy / 420) * 100}%`,
                                transform: "translate(-50%, -50%)",
                            }}
                        >
                            <Image
                                src={`/icons/${node.id}.png`}
                                alt={node.label}
                                width={196}
                                height={196}
                                className="object-contain w-full h-full"
                                style={{ pointerEvents: "auto" }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Mobile vertical list

function MobileInfographic(): React.ReactElement {
    return (
        <div className="flex flex-col">
            {NODES.map((node, idx) => {
                const [prefix, num] = node.label.split(" ");
                const isLast = idx === NODES.length - 1;
                const ringStyle = RING_COLORS_CSS[node.ring];
                const dividerColor = DIVIDER_COLORS[node.id % DIVIDER_COLORS.length];

                return (
                    <div key={node.id} className="flex gap-5 sm:gap-6">
                        {/* Left: connector line + circle */}
                        <div className="flex flex-col items-center flex-shrink-0">
                            {/* Ring circle */}
                            <div
                                className="flex items-center justify-center rounded-full flex-shrink-0"
                                style={{
                                    width: "78px",
                                    height: "78px",
                                    background: ringStyle,
                                    padding: "5px",
                                    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                                }}
                            >
                                <div
                                    className="w-full h-full rounded-full bg-white flex items-center justify-center"
                                >
                                    <Image src={`/icons/${node.id}.png`} alt={node.label} width={48} height={48} className="object-contain" />
                                </div>
                            </div>

                            {/* Vertical dotted connector */}
                            {!isLast && (
                                <div
                                    style={{
                                        width: "2px",
                                        flexGrow: 1,
                                        minHeight: "32px",
                                        backgroundImage: "repeating-linear-gradient(to bottom, #1a1a4e 0px, #1a1a4e 5px, transparent 5px, transparent 12px)",
                                        opacity: 0.25,
                                        margin: "4px 0",
                                    }}
                                />
                            )}
                        </div>

                        {/* Right: text content */}
                        <div className={`flex flex-col justify-center ${isLast ? "pb-0" : "pb-6 sm:pb-8"}`}>
                            <div className="flex items-baseline gap-1.5 mb-1">
                                <span className="font-extrabold text-xs sm:text-sm tracking-wide" style={{ color: "#1a1a4e" }}>
                                    {prefix}
                                </span>
                                <span className="font-extrabold text-xs sm:text-sm" style={{ color: "#F5A623" }}>
                                    {num}
                                </span>
                            </div>
                            <div
                                className="mb-2"
                                style={{ height: "1.5px", width: "24px", background: dividerColor, opacity: 0.4 }}
                            />
                            <p className="text-xs sm:text-sm" style={{ color: "#6B6B8A", lineHeight: 1.6 }}>
                                {node.description}
                            </p>
                        </div>
                    </div>
                );
            })}

            {/* Airplane end marker */}
            <div className="flex items-center gap-3 mt-2 pl-4 sm:pl-6">
                <div className="relative w-7 h-7 sm:w-8 sm:h-8">
                    <Image
                        src="/images/plane.png"
                        alt="Plane icon"
                        fill
                        className="object-contain"
                    />
                </div>
                <span className="text-xs font-medium" style={{ color: "#6B6B8A" }}>Your journey starts here</span>
            </div>
        </div>
    );
}

// Main Section

export default function TravelNeedsSection(): React.ReactElement {
    return (
        <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {/* Header */}
            <h2
                className="font-extrabold mb-3"
                style={{
                    color: "#1a1a4e",
                    fontSize: "clamp(1.4rem, 3vw, 2rem)",
                    lineHeight: 1.2,
                }}
            >
                All Your Nepal Travel Needs, One Place
            </h2>
            <p
                className="mb-8 sm:mb-10 max-w-xl"
                style={{ color: "#6B6B8A", fontSize: "clamp(0.85rem, 1.5vw, 0.95rem)", lineHeight: 1.6 }}
            >
                From booking your flight to finding a place to stay — AD Travel handles every part of your Nepal journey.
            </p>

            {/* Responsive switch: SVG on md+, vertical list on mobile */}
            <div className="hidden md:block">
                <DesktopInfographic />
            </div>
            <div className="block md:hidden">
                <MobileInfographic />
            </div>
        </section>
    );
}