import Image from "next/image";
import React from "react";

const ITEMS = [
    {
        title: "Personalized Support",
        text: "Get the help you need, when you need it. Our friendly and knowledgeable team offers one-on-one support to answer your questions and guide you through your tax return.",
        icon: "/icons/Personalized Support.png",
    },
    {
        title: "Maximized Refunds",
        text: "We go beyond basic filing to uncover every deduction and credit you’re entitled to. Our thorough review process is designed to help you keep more of what you’ve earned.",
        icon: "/icons/Maximized Refunds.png",
    },
    {
        title: "Secure & Confidential",
        text: "Your personal and financial information is treated with the highest level of care and confidentiality. We follow strict privacy standards to ensure your data is always handled responsibly.",
        icon: "/icons/Secure & Confidential.png",
    },
];

export default function ServicesSection() {
    return (
        <section className="py-12 lg:py-20 ">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-sm uppercase text-[#F5A623] text-center font-semibold mb-3">About Us</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-center text-black mb-2">
                    Simplify Your Tax Obligations
                </h2>
                <p className="text-center text-sm text-gray-600 max-w-2xl mx-auto mb-8">
                    Accurate tax filing, expert advice, and maximum refunds — all with a team you can trust.
                </p>

                <div className="grid grid-cols-1 gap-6">
                    {/* Top full-width card */}
                    <div className="rounded-xl bg-white border border-[#E9DFF8] p-6 shadow-sm flex flex-col md:flex-row items-center md:justify-between gap-6">
                        <div className="pr-6 max-w-2xl text-center md:text-left">
                            <h3 className="text-xl font-semibold text-black">{ITEMS[0]?.title}</h3>
                            <p className="text-sm text-gray-600 mt-2">{ITEMS[0]?.text}</p>
                        </div>
                        <div
                            className="w-28 h-28 sm:w-36 sm:h-28 md:w-[186px] md:h-[145px] relative flex-shrink-0 mx-auto md:mx-0"
                            style={{ transform: "rotate(0deg)", opacity: 1 }}
                        >
                            <Image src={ITEMS[0]?.icon ?? "/icons/default-icon.png"} alt={ITEMS[0]?.title ?? "Service Icon"} fill className="object-contain" />
                        </div>
                    </div>

                    {/* Two-column row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ITEMS.slice(1).map((it) => (
                            <div key={it.title} className="rounded-xl bg-white border border-[#E9DFF8] p-6 shadow-sm flex flex-col md:flex-row items-center md:justify-between gap-4">
                                <div className="text-center md:text-left">
                                    <h4 className="text-lg font-semibold text-black">{it.title}</h4>
                                    <p className="text-sm text-gray-600 mt-2">{it.text}</p>
                                </div>
                                <div
                                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-[136px] md:h-[135px] relative flex-shrink-0 mx-auto md:mx-0"
                                    style={{ transform: "rotate(0deg)", opacity: 1 }}
                                >
                                    <Image src={it.icon ?? "/icons/default-icon.png"} alt={it.title ?? "Service Icon"} fill className="object-contain" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
