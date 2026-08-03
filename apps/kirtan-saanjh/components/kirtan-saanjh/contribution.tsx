"use client";

import React, { useMemo, useState, ChangeEvent } from "react";
import Image from "next/image";
import { Loader2Icon } from "lucide-react";
import { toast } from "sonner";
import { useCreateDonationCheckoutMutation, useGetTotalRaisedQuery, useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

const DEFAULT_PRESET_AMOUNTS = [10, 25, 50, 100] as const;
const DEFAULT_HORAC_SHARE = 0.1;

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-AU", {
        style: "currency",
        currency: "AUD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

interface DonationContent {
    label?: string;
    title?: string;
    description?: string;
    presetAmounts?: number[];
    horacShare?: number;
    horacDescription?: string;
    ctaText?: string;
    currency?: string;
    backgroundImage?: string;
    horacLogoImage?: string;
}

function ContributeButton({ amount }: { amount: number }): React.ReactElement {
    const [checkout, { isLoading }] = useCreateDonationCheckoutMutation();

    const handleClick = async () => {
        if (amount <= 0) {
            toast.error("Please enter an amount greater than $0");
            return;
        }

        try {
            const { url } = await checkout({ amount, currency: "AUD" }).unwrap();
            window.location.href = url;
        } catch {
            toast.error("Something went wrong", {
                description: "Unable to create checkout session. Please try again.",
            });
        }
    };

    return (
        <button
            onClick={handleClick}
            disabled={isLoading}
            className="rounded-xl bg-[#1a1a4e] text-white font-semibold uppercase tracking-[0.18em] text-sm h-12 px-8 hover:bg-[#2a2a6e] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 animate-bounce shadow-[0_0_20px_rgba(247,148,30,0.3)] hover:shadow-[0_0_30px_rgba(247,148,30,0.5)]"
        >
            {isLoading ? (
                <Loader2Icon className="size-4 animate-spin" />
            ) : (
                "Contribute Now"
            )}
        </button>
    );
}

function RaisedAmounts(): React.ReactElement {
    const { data, isLoading } = useGetTotalRaisedQuery("30d");
    const raised30Days = data?.raised30Days ?? 0;

    return (
        <div className="flex items-center justify-center gap-2 mb-4">
            {isLoading ? (
                <div className="w-56 h-10 rounded-xl bg-white/10 animate-pulse" />
            ) : (
                <>
                    <span className="text-sm md:text-base font-bold text-[#F7941E] tabular-nums">
                        {formatCurrency(raised30Days)}
                    </span>
                    <span className="text-white/50 text-[0.6rem] tracking-widest uppercase">
                        Raised in Last 30 Days
                    </span>
                </>
            )}
        </div>
    );
}

export default function KirtanDonationSection(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("contribution");
    const c = (content?.data ?? {}) as DonationContent;

    const PRESET_AMOUNTS = c.presetAmounts ?? DEFAULT_PRESET_AMOUNTS;
    const HORAC_SHARE = c.horacShare ?? DEFAULT_HORAC_SHARE;

    const [selected, setSelected] = useState<number | null>(25);
    const [custom, setCustom] = useState<string>("25");

    const amount = useMemo(() => {
        const parsed = selected ?? parseFloat(custom);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }, [selected, custom]);

    const horacAmount = amount * HORAC_SHARE;

    // Fill percentage for the progress bar — visually represents the 10% split,
    // but with a floor so the sliver is always visible even at $0.
    const fillPercent = Math.max(10, Math.min(100, HORAC_SHARE * 100 + 5));

    return (
        <div>
            <section id="contribute" className="relative w-full overflow-hidden" style={{ minHeight: "560px" }}>

                {/* BG image */}
                <Image src={c.backgroundImage || "/kirtan-saanjh/contribution.jpg"} alt="Contribution background" fill className="object-cover object-center" priority />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/55 pointer-events-none" />

                {/* Fade bridge — smooth transition from beige volunteer section */}
                <div className="absolute top-0 left-0 right-0 h-24 z-10 pointer-events-none bg-gradient-to-b from-[#F5EDD8] to-transparent" />

                {/* Content */}
                <div className="relative z-20 flex flex-col items-center text-center px-6 py-20 md:px-16">
                    <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#F7941E] mb-4">
                        {c.label || "Support the Movement"}
                    </p>
                    <h2 className="text-3xl md:text-5xl font-semibold text-white mb-5 leading-tight">
                        {c.title || "Chip in what you can."}
                    </h2>
                    <p className="text-base md:text-xl text-white/85 leading-relaxed max-w-3xl mb-10">
                        {c.description
                            ? c.description.replace("{horacShare}", String(HORAC_SHARE * 100))
                            : `Every contribution helps run the next Kirtan Saanjh — and ${HORAC_SHARE * 100}% moves straight on to HORAC Nepal.`}
                    </p>

                    {/* Preset amounts — pill style */}
                    <div className="flex flex-wrap justify-center gap-3 mb-8 rounded-full bg-black/25 p-1.5 border border-white/10">
                        {PRESET_AMOUNTS.map((amt) => (
                            <button
                                key={amt}
                                onClick={() => { setSelected(amt); setCustom(String(amt)); }}
                                className={`w-20 h-11 rounded-full font-semibold text-base transition-all ${selected === amt
                                    ? "bg-[#F7941E] text-[#1a1a4e] shadow-[0_0_0_1px_rgba(251,191,36,0.6)]"
                                    : "text-white/80 hover:text-white hover:bg-white/10"
                                    }`}
                            >
                                ${amt}
                            </button>
                        ))}
                    </div>

                    {/* Custom amount — underline style */}
                    <div className="flex flex-col items-center mb-3">
                        <div className="flex items-end gap-4">
                            <div className="flex flex-col items-center">
                                <div className="flex items-end gap-2">
                                    <span className="text-[#F7941E] text-2xl font-semibold pb-1">$</span>
                                    <input
                                        type="number"
                                        value={custom}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                            setCustom(e.target.value);
                                            setSelected(null);
                                        }}
                                        className="w-20 bg-transparent text-white text-3xl font-semibold text-center outline-none placeholder:text-white/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                        min={1}
                                    />
                                </div>
                                <div className="h-px bg-white/25 mt-1 w-full" />
                            </div>
                            <span className="text-[#F7941E]/80 text-xs uppercase tracking-[0.15em] pb-1">
                                custom amount
                            </span>
                        </div>
                    </div>

                    {/* Progress bar — $ to HORAC split */}
                    <div className="w-full max-w-md mb-8">
                        <div className="relative h-2.5 rounded-full bg-white/15 overflow-hidden">
                            <div
                                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#F7941E] to-[#fbbf24] transition-all duration-300"
                                style={{ width: `${fillPercent}%` }}
                            />
                        </div>
                        <div className="flex items-center justify-between mt-2 text-xs font-semibold tracking-wide">
                            <span className="text-[#F7941E]">
                                ${horacAmount.toFixed(2)} <span className="text-white/60 font-medium">→ HORAC Nepal</span>
                            </span>
                            <span className="text-[#F7941E]">10%</span>
                        </div>
                    </div>

                    {/* CTA */}
                    <ContributeButton amount={amount} />

                    {/* Raised amounts */}
                    <RaisedAmounts />
                </div>
            </section>
        </div>
    );
}