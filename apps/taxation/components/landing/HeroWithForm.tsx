"use client";

import React from "react";

export default function HeroWithForm() {
    return (
        <section className="relative w-full overflow-hidden bg-[#E6E6E6]">
            {/* Background image — hidden on mobile, visible md+ */}
            <div
                className="absolute inset-0 hidden md:block"
                style={{
                    backgroundImage: "url('/images/House.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "right center",
                }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 hidden md:block bg-gray-500/25" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-8">

                {/* ── LEFT: Copy ── */}
                <div className="flex-1 w-full lg:max-w-xl">
                    <p className="text-xs font-bold tracking-widest text-[#F5A623] uppercase mb-3">
                        AD Finance
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-[#2E2060] mb-4 sm:mb-6">
                        Your Dream Home Starts Here
                    </h1>

                    <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-lg">
                        Navigate the mortgage process with confidence and clarity. We
                        simplify every step by ensuring you get access to the best options
                        available. Our expert guidance helps you find a home loan solution
                        tailored to your financial goals, budget, and lifestyle—so you can
                        move forward knowing you&apos;ve made the right choice.
                    </p>

                    <ul className="space-y-3 mb-8 sm:mb-10">
                        {["Expert Guidance", "Fast Approval", "Competitive Rates"].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <span className="w-5 h-5 rounded bg-[#2E2060] flex items-center justify-center shrink-0">
                                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                                        <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <span className="text-sm text-gray-600">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-3 sm:gap-4">
                        <button className="bg-[#2E2060] text-white text-sm font-semibold px-5 sm:px-7 py-3 rounded-lg shadow-md hover:bg-[#3d2d80] transition-colors">
                            Get Started Today
                        </button>
                        <button className="border-2 border-[#2E2060] text-[#2E2060] text-sm font-semibold px-5 sm:px-7 py-3 rounded-lg hover:bg-[#2E2060] hover:text-white transition-colors">
                            Speak To An Advisor
                        </button>
                    </div>
                </div>

                {/* ── RIGHT: Consultation Card ── */}
                <div className="w-full sm:max-w-md lg:w-[420px] xl:w-[460px] lg:ml-auto shrink-0">
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-2xl p-5 sm:p-6">
                        <h3 className="text-xl font-bold text-[#2E2060] text-center mb-4">
                            How can we help?
                        </h3>
                        <div className="bg-gray-200/80 rounded-xl p-4 flex flex-col gap-3">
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
