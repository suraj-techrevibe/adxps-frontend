"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ArrowLeftIcon } from "lucide-react";
import { useCreateLoanInquiryMutation } from "@/store/api/taxation-api";

type SubCategory = {
    id: string;
    label: string;
    file: string;
};

type IconItem = {
    id: string;
    file: string;
    label: string;
    subItems?: SubCategory[];
};

const ITEMS: IconItem[] = [
    {
        id: "home",
        file: "Home.png",
        label: "Home",
        subItems: [
            { id: "home-refinance", label: "Refinance", file: "refinance.png" },
            { id: "home-new", label: "New Home Loan", file: "house.png" },
        ],
    },
    {
        id: "car",
        file: "Car.png",
        label: "Car",
        subItems: [
            { id: "car-personal", label: "Personal", file: "beach-chair.png" },
            { id: "car-business", label: "Business", file: "vegetable-shop.png" },
        ],
    },
    { id: "personal", file: "Personal.png", label: "Personal" },
    { id: "commercial", file: "Commercial Loans.png", label: "Commercial Loans" },
    { id: "property", file: "Property Loan Investment.png", label: "Property Loan Investment" },
    { id: "smsf", file: "SMSF Loan.png", label: "SMSF Loan" },
];

const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);

export default function LoanCategories() {
    const [selectedItem, setSelectedItem] = useState<IconItem | null>(null);
    const [parentItem, setParentItem] = useState<IconItem | null>(null);
    const [view, setView] = useState<"grid" | "subcategories" | "form">("grid");
    const [step, setStep] = useState(1);
    const [loanAmount, setLoanAmount] = useState(1_000_000);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const formRef = useRef<HTMLDivElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [createLoanInquiry] = useCreateLoanInquiryMutation();

    const resetForm = () => {
        setView("grid");
        setTimeout(() => {
            setSelectedItem(null);
            setParentItem(null);
            setStep(1);
            setLoanAmount(1_000_000);
            setName("");
            setEmail("");
            setPhone("");
        }, 350);
    };

    const submitInquiry = useCallback(async () => {
        if (!selectedItem || isSubmitting) return;
        setIsSubmitting(true);
        try {
            await createLoanInquiry({
                source: "loan_category",
                loanType: selectedItem.label,
                loanAmount,
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
            }).unwrap();
            setStep(5);
        } catch {
            setIsSubmitting(false);
        }
    }, [selectedItem, isSubmitting, createLoanInquiry, loanAmount, name, email, phone]);

    const handleItemClick = (item: IconItem) => {
        if (item.subItems && item.subItems.length > 0) {
            setParentItem(item);
            setView("subcategories");
        } else {
            setSelectedItem(item);
            setStep(1);
            setView("form");
        }
    };

    const handleSubcategoryClick = (sub: SubCategory) => {
        if (!parentItem) return;
        setSelectedItem({ ...parentItem, subItems: undefined, label: sub.label });
        setStep(1);
        setLoanAmount(1_000_000);
        setName("");
        setEmail("");
        setPhone("");
        setView("form");
    };

    const canContinue = () => {
        if (step === 2) return name.trim().length > 0;
        if (step === 3) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (step === 4) return phone.trim().length >= 6;
        return true;
    };

    const goBack = () => {
        if (step === 1) {
            if (parentItem) {
                setView("subcategories");
            } else {
                resetForm();
            }
        } else {
            setStep((s) => s - 1);
        }
    };

    const sliderPercent = ((loanAmount - 100_000) / (10_000_000 - 100_000)) * 100;

    return (
        <section id="loan-categories" className="px-6 md:px-16 py-12 overflow-hidden">
            <style>{`
                .loan-panel {
                    transition: opacity 350ms ease, transform 350ms ease;
                }
                .loan-panel-hidden-left {
                    opacity: 0;
                    transform: translateX(-40px);
                    pointer-events: none;
                    position: absolute;
                    width: 100%;
                }
                .loan-panel-hidden-right {
                    opacity: 0;
                    transform: translateX(40px);
                    pointer-events: none;
                    position: absolute;
                    width: 100%;
                }
                .loan-panel-visible {
                    opacity: 1;
                    transform: translateX(0);
                }
                input[type=range]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    width: 26px;
                    height: 26px;
                    border-radius: 50%;
                    background: #ffffff;
                    border: 2px solid #d1d5db;
                    box-shadow: 0 1px 4px rgba(0,0,0,0.18);
                    cursor: pointer;
                }
                input[type=range]::-moz-range-thumb {
                    width: 26px;
                    height: 26px;
                    border-radius: 50%;
                    background: #ffffff;
                    border: 2px solid #d1d5db;
                    box-shadow: 0 1px 4px rgba(0,0,0,0.18);
                    cursor: pointer;
                }
            `}</style>

            {/* Wrapper keeps height stable during transition */}
            <div className="relative">

                {/* ── ICON GRID ── */}
                <div
                    className={`loan-panel ${
                        view === "grid"
                            ? "loan-panel-visible"
                            : "loan-panel-hidden-left"
                    }`}
                >
                    <p className="text-xs font-semibold tracking-widest text-amber-500 uppercase text-center">Loan Categories</p>
                    <h2 className="text-2xl md:text-3xl font-semibold text-center mt-3 mb-8">What type of loan do you need?</h2>
                    <div className="grid grid-cols-3 gap-3 md:flex md:flex-wrap md:gap-10">
                        {ITEMS.map((item) => {
                            const src = `/icons/${encodeURIComponent(item.file)}`;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleItemClick(item)}
                                    className="focus:outline-none"
                                >
                                    <div className="flex flex-col items-center justify-center gap-2 w-full h-[120px] md:w-[150px] md:h-[198px] rounded-[20px] transition-all duration-200 hover:bg-amber-50">
                                        <div className="relative w-[52px] h-[52px] md:w-[90px] md:h-[90px]">
                                            <Image
                                                src={src}
                                                alt={item.label}
                                                fill
                                                sizes="(max-width: 768px) 52px, 90px"
                                                className="object-contain"
                                            />
                                        </div>
                                        <span className="text-[10px] md:text-sm text-center max-w-[90px] text-gray-600 leading-tight">
                                            {item.label}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── SUBCATEGORIES ── */}
                {parentItem && (
                    <div
                        className={`loan-panel ${
                            view === "subcategories"
                                ? "loan-panel-visible"
                                : view === "grid"
                                ? "loan-panel-hidden-right"
                                : "loan-panel-hidden-left"
                        }`}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1 text-center">
                                <p className="text-xs font-semibold tracking-widest text-amber-500 uppercase">Loan Categories</p>
                                <h2 className="text-2xl md:text-3xl font-semibold mt-3 mb-8">
                                    What type of {parentItem.label.toLowerCase()} loan do you need?
                                </h2>
                            </div>
                            <button
                                onClick={() => setView("grid")}
                                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex-shrink-0"
                                aria-label="Go back"
                            >
                                <ArrowLeftIcon className="text-gray-600" />
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3 md:flex md:flex-wrap md:gap-10">
                            {parentItem.subItems!.map((sub) => {
                                const src = `/icons/${encodeURIComponent(sub.file)}`;
                                return (
                                    <button
                                        key={sub.id}
                                        onClick={() => handleSubcategoryClick(sub)}
                                        className="focus:outline-none"
                                    >
                                        <div className="flex flex-col items-center justify-center gap-2 w-full h-[120px] md:w-[150px] md:h-[198px] rounded-[20px] transition-all duration-200 hover:bg-amber-50">
                                            <div className="relative w-[52px] h-[52px] md:w-[90px] md:h-[90px]">
                                                <Image
                                                    src={src}
                                                    alt={sub.label}
                                                    fill
                                                    sizes="(max-width: 768px) 52px, 90px"
                                                    className="object-contain"
                                                />
                                            </div>
                                            <span className="text-[10px] md:text-sm text-center max-w-[90px] text-gray-600 leading-tight">
                                                {sub.label}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ── STEP FORM ── */}
                {selectedItem && (
                    <div
                        ref={formRef}
                        className={`loan-panel pt-16 ${
                            view === "form"
                                ? "loan-panel-visible"
                                : "loan-panel-hidden-right"
                        }`}
                    >
                        <div className="max-w-3xl mx-auto gap-y-6  min-h-[260px] flex flex-col">

                            {/* Header row */}
                            <div className="flex items-start justify-between mb-10">
                                <h2 className="text-lg md:text-3xl font-semibold text-gray-900 leading-snug whitespace-nowrap">
                                    {step === 1 && "What is your current loan amount?"}
                                    {step === 2 && "What is your full name?"}
                                    {step === 3 && "What is your email address?"}
                                    {step === 4 && "What is your phone number?"}
                                    {step === 5 && "Thank you!"}
                                </h2>

                                {step <= 4 && (
                                    <button
                                        onClick={goBack}
                                        className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex-shrink-0"
                                        aria-label="Go back"
                                    >
                                        <ArrowLeftIcon className=" text-gray-600 " />
                                    </button>
                                )}
                            </div>

                            {/* Step content */}
                            <div className="flex-1">

                                {/* Step 1: amount + continue side by side, slider below */}
                                {step === 1 && (
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between gap-4">
                                            <p className="text-4xl font-bold" style={{ color: "#2DC9A0" }}>
                                                {formatCurrency(loanAmount)}
                                            </p>
                                            <button
                                                onClick={() => setStep(2)}
                                                className="px-8 py-3 rounded-full text-white font-semibold text-sm flex-shrink-0"
                                                style={{ backgroundColor: "#111827" }}
                                            >
                                                Continue
                                            </button>
                                        </div>
                                        <input
                                            type="range"
                                            min={100_000}
                                            max={10_000_000}
                                            step={50_000}
                                            value={loanAmount}
                                            onChange={(e) => setLoanAmount(Number(e.target.value))}
                                            className="w-full h-2 rounded-full appearance-none cursor-pointer"
                                            style={{
                                                background: `linear-gradient(to right, #111827 0%, #111827 ${sliderPercent}%, #e5e7eb ${sliderPercent}%, #e5e7eb 100%)`,
                                            }}
                                        />
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="flex items-end gap-6">
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && canContinue() && setStep(3)}
                                            autoFocus
                                            className="flex-1 border-b-2 border-gray-200 focus:border-gray-800 outline-none py-4 text-2xl text-gray-800 placeholder-gray-300 transition-colors bg-transparent"
                                        />
                                        <button
                                            onClick={() => setStep(3)}
                                            disabled={!canContinue()}
                                            className="px-10 py-3.5 rounded-full text-white font-semibold text-sm flex-shrink-0 transition-opacity disabled:opacity-40"
                                            style={{ backgroundColor: "#111827" }}
                                        >
                                            Continue
                                        </button>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="flex items-end gap-6">
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && canContinue() && setStep(4)}
                                            autoFocus
                                            className="flex-1 border-b-2 border-gray-200 focus:border-gray-800 outline-none py-4 text-2xl text-gray-800 placeholder-gray-300 transition-colors bg-transparent"
                                        />
                                        <button
                                            onClick={() => setStep(4)}
                                            disabled={!canContinue()}
                                            className="px-10 py-3.5 rounded-full text-white font-semibold text-sm flex-shrink-0 transition-opacity disabled:opacity-40"
                                            style={{ backgroundColor: "#111827" }}
                                        >
                                            Continue
                                        </button>
                                    </div>
                                )}

                                {step === 4 && (
                                    <div className="flex items-end gap-6">
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && canContinue() && !isSubmitting && submitInquiry()}
                                            autoFocus
                                            className="flex-1 border-b-2 border-gray-200 focus:border-gray-800 outline-none py-4 text-2xl text-gray-800 placeholder-gray-300 transition-colors bg-transparent"
                                        />
                                        <button
                                            onClick={submitInquiry}
                                            disabled={!canContinue() || isSubmitting}
                                            className="px-10 py-3.5 rounded-full text-white font-semibold text-sm flex-shrink-0 transition-opacity disabled:opacity-40"
                                            style={{ backgroundColor: "#111827" }}
                                        >
                                            {isSubmitting ? "Submitting..." : "Continue"}
                                        </button>
                                    </div>
                                )}

                                {step === 5 && (
                                    <div className="flex flex-col items-center text-center space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="w-20 h-20 rounded-full flex items-center justify-center animate-bounce-in"
                                            style={{ backgroundColor: "#EEF9F6" }}>
                                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                                <circle cx="20" cy="20" r="18" stroke="#2DC9A0" strokeWidth="2" fill="#EEF9F6" />
                                                <path d="M12 20L18 26L28 14" stroke="#2DC9A0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="max-w-md">
                                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                                Inquiry Submitted!
                                            </h3>
                                            <p className="text-gray-500 text-base leading-relaxed">
                                                Our agent will contact you shortly regarding your{" "}
                                                <span className="font-semibold text-gray-800">{selectedItem.label}</span> loan enquiry.
                                            </p>
                                        </div>
                                        <div className="w-full border-t border-gray-100 pt-5 mt-2">
                                            <div className="grid grid-cols-2 gap-4 text-left text-sm max-w-xs mx-auto">
                                                <span className="text-gray-400">Loan Type</span>
                                                <span className="font-medium text-gray-800 text-right">{selectedItem.label}</span>
                                                <span className="text-gray-400">Amount</span>
                                                <span className="font-medium text-gray-800 text-right">{formatCurrency(loanAmount)}</span>
                                                <span className="text-gray-400">Name</span>
                                                <span className="font-medium text-gray-800 text-right">{name}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {step === 5 && (
                                <div className="mt-8 flex justify-center">
                                    <button
                                        onClick={resetForm}
                                        className="px-10 py-3.5 rounded-full text-white font-semibold text-sm hover:opacity-80 transition-opacity"
                                        style={{ backgroundColor: "#111827" }}
                                    >
                                        Start New Inquiry
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
