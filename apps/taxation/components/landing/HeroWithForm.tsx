"use client";

import React from "react";
import Link from "next/link";

export default function HeroWithForm() {
    return (
        <section className="relative w-full overflow-hidden bg-[#F5F0E8]">
            {/* Background image — only at lg+ where two-column layout fits it properly */}
            <div
                className="absolute inset-0 hidden lg:block"
                style={{
                    backgroundImage: "url('/images/House.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "right center",
                }}
            />
            {/* Overlay — only when bg image is visible */}
            <div className="absolute inset-0 hidden lg:block bg-gray-900/40" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-10 sm:py-14 lg:py-20 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">

                {/* ── LEFT: Copy ── */}
                <div className="flex-1 w-full lg:max-w-xl">
                    <p className="text-xs font-bold tracking-widest text-[#F5A623] uppercase mb-3">
                        AD Finance
                    </p>

                    <h1 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold leading-tight text-[#2E2060] lg:text-white mb-4 sm:mb-5">
                        Your Dream Home Starts Here
                    </h1>

                    <p className="text-sm text-gray-600 lg:text-gray-200 leading-relaxed mb-6 max-w-lg">
                        Navigate the mortgage process with confidence and clarity. We
                        simplify every step by ensuring you get access to the best options
                        available. Our expert guidance helps you find a home loan solution
                        tailored to your financial goals, budget, and lifestyle—so you can
                        move forward knowing you&apos;ve made the right choice.
                    </p>

                    <ul className="space-y-2.5 mb-7">
                        {["Expert Guidance", "Fast Approval", "Competitive Rates"].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <span className="w-5 h-5 rounded bg-[#2E2060] lg:bg-white/20 flex items-center justify-center shrink-0">
                                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                                        <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <span className="text-sm text-gray-600 lg:text-gray-200">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-row items-center gap-3 sm:gap-4">
                        <Link prefetch={false} href="#loan-categories" className="shrink-0">
                            <button className="cursor-pointer bg-[#2E2060] lg:bg-white lg:text-[#2E2060] text-white text-sm font-semibold px-5 sm:px-7 py-3 rounded-lg shadow-md hover:opacity-90 transition-opacity whitespace-nowrap">
                                Get Started Today
                            </button>
                        </Link>
                        <Link prefetch={false} href="/contact?inquiry=finance-broker" className="shrink-0">
                            <button className="cursor-pointer border-2 border-[#2E2060] lg:border-white text-[#2E2060] lg:text-white text-sm font-semibold px-5 sm:px-7 py-3 rounded-lg hover:bg-[#2E2060] lg:hover:bg-white lg:hover:text-[#2E2060] transition-colors whitespace-nowrap">
                                Speak To An Advisor
                            </button>
                        </Link>
                    </div>
                </div>

                {/* ── RIGHT: Consultation Card ── */}
                <div className="w-full max-w-sm sm:max-w-md mx-auto lg:mx-0 lg:w-[400px] xl:w-[440px] lg:ml-auto shrink-0">
                    <div className="bg-white/90 lg:bg-white/70 backdrop-blur-sm rounded-2xl shadow-2xl p-5 sm:p-6">
                        <h3 className="text-xl font-bold text-[#2E2060] text-center mb-4">
                            How can we help?
                        </h3>
                        <div className="bg-gray-100 lg:bg-gray-200/80 rounded-xl p-4 flex flex-col gap-3">
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-white rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#2E2060]/30"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full bg-white rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#2E2060]/30"
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="w-full bg-white rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#2E2060]/30"
                            />
                            <button className="w-full bg-[#F5A623] hover:bg-[#e09610] text-white font-semibold text-sm py-3 rounded-lg shadow transition-colors mt-1">
                                Get a Consultation
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
