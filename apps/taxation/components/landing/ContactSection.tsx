"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCreateContactSubmissionMutation } from "@/store/api/taxation-api";

function ContactForm() {
    const searchParams = useSearchParams();
    const initialInquiry = searchParams.get("inquiry") ?? "";

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        inquiry: initialInquiry,
        message: "",
    });
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [createContactSubmission] = useCreateContactSubmissionMutation();

    function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSending(true);
        try {
            await createContactSubmission({
                module: "TAXATION",
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                purpose: form.inquiry || "general",
                notes: form.message.trim(),
            }).unwrap();
            setSubmitted(true);
            setForm({ firstName: "", lastName: "", phone: "", email: "", inquiry: "", message: "" });
        } catch {
            // silently fail
        } finally {
            setSending(false);
        }
    }

    const CONTACT_CARDS = [
        {
            id: "address",
            label: "Level 6/315–321 Pitt St, Sydney NSW 2000",
            icon: <MapPin className="w-5 h-5 md:w-7 md:h-7" />,
            href: "https://www.google.com/maps/search/?api=1&query=Level+6+315-321+Pitt+St+Sydney+NSW+2000",
        },
        {
            id: "phone",
            label: "(02) 9059 8258",
            icon: <Phone className="w-5 h-5 md:w-7 md:h-7" />,
            href: "tel:+61290598258",
        },
        {
            id: "email",
            label: "tax@adxps.com.au",
            icon: <Mail className="w-5 h-5 md:w-7 md:h-7" />,
            href: "mailto:tax@adxps.com.au",
        },
    ];

    return (
        <section>
            {/* Hero banner */}
            <div
                className="w-full flex flex-col items-center justify-center pt-16 sm:pt-24 pb-10 px-6 text-center"
                style={{ backgroundImage: "url('/images/contactBg.png')", backgroundSize: "cover", backgroundPosition: "center" }}
            >
                <p className="text-3xl sm:text-4xl md:text-5xl text-[#2A2662] font-semibold mb-3 sm:mb-5">Contact Us</p>
                <p className="text-[#2A2662] max-w-2xl text-sm md:text-lg leading-relaxed">
                    We&apos;re here to help you every step of the way. Whether you have questions, need assistance with our
                    services, or want personalized guidance — feel free to get in touch with our team anytime.
                </p>
            </div>

            {/* Contact info cards — in normal flow, negative margin overlaps hero bottom */}
            <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 -mt-5 flex flex-col md:flex-row items-stretch justify-center gap-2 md:gap-3">
                {CONTACT_CARDS.map((card) => (
                    <a
                        key={card.id}
                        href={card.href}
                        target={card.href && card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href && card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-3 bg-[#F5ECD8] border border-[#E8D9C0] w-full md:flex-1 px-4 py-3.5 md:h-[80px] rounded-[17px] hover:opacity-95 shadow-sm"
                        aria-label={card.label}
                    >
                        <div className="flex items-center justify-center text-[#2A2662] shrink-0">
                            {card.icon}
                        </div>
                        <div className="text-sm font-medium text-[#2E2060] leading-snug">
                            {card.label}
                        </div>
                    </a>
                ))}
            </div>

            <div className="pt-8 pb-12 lg:pb-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Form + right info */}
                <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#F7E6CB] justify-center content-center p-4 sm:p-6 gap-6 lg:gap-8 rounded-xl">
                    <form onSubmit={handleSubmit} className="p-2 sm:p-4">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">First Name</legend>
                                <input name="firstName" id="firstName" value={form.firstName} onChange={onChange} placeholder="Enter your first name" className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent" />
                            </fieldset>
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">Last Name</legend>
                                <input name="lastName" id="lastName" value={form.lastName} onChange={onChange} placeholder="Enter your last name" className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent" />
                            </fieldset>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">Contact Number</legend>
                                <input name="phone" id="phone" value={form.phone} onChange={onChange} placeholder="Enter your number" className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent" />
                            </fieldset>
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">Email</legend>
                                <input name="email" id="email" value={form.email} onChange={onChange} placeholder="Enter your email" className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent" />
                            </fieldset>
                        </div>

                        <div className="mb-4">
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">Inquiry Type</legend>
                                <select name="inquiry" id="inquiry" value={form.inquiry} onChange={onChange} className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent appearance-none pr-8">
                                    <option value="">Select inquiry type</option>
                                    <option value="filing">Filing</option>
                                    <option value="advice">Advice</option>
                                    <option value="abn">ABN / Tax Returns</option>
                                    <option value="finance-broker">Finance / Broker</option>
                                    <option value="other">Other</option>
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9B8C7A]">&#8964;</span>
                            </fieldset>
                        </div>

                        <div className="mb-4">
                            <fieldset className="relative border border-[#C8B89A] rounded-[10px] focus-within:border-[#2A2662] transition-colors bg-whi">
                                <legend className="text-xs text-[#9B8C7A] px-2 ml-2">How can we help?</legend>
                                <textarea name="message" id="message" value={form.message} onChange={onChange} rows={5} placeholder="Leave comments" className="w-full px-4 pb-2 text-sm text-black outline-none bg-transparent resize-none" />
                            </fieldset>
                        </div>

                        <div className="flex items-center justify-center">
                            {submitted ? (
                                <div className="text-center">
                                    <p className="text-green-700 font-semibold">Thank you! We&apos;ll get back to you shortly.</p>
                                    <button type="button" onClick={() => setSubmitted(false)} className="text-sm text-[#F5A623] hover:underline mt-2 font-semibold">Submit another</button>
                                </div>
                            ) : (
                                <button type="submit" disabled={sending} className="bg-[#F5A623] text-white px-16 py-3 rounded-md font-semibold hover:opacity-95">
                                    {sending ? "Submitting..." : "Submit"}
                                </button>
                            )}
                        </div>
                    </form>

                    <div className="flex flex-col justify-center px-6">
                        <h3 className="text-2xl font-semibold text-[#2E2060] mb-3">Have a question or need expert advice?</h3>
                        <p className="text-sm text-gray-600 mb-6">Fill out the contact form with your enquiry, and our team will get back to you shortly with clear guidance and next steps or reach us now.</p>

                        <div className="bg-white rounded-lg border border-[#EDE6DF] p-4 shadow-sm">
                            <p className="text-sm text-[#2E2060] font-semibold">Office Hours</p>
                            <p className="text-sm text-gray-600">Mon – Fri: 9:00am – 5:30pm</p>
                            <p className="text-sm text-gray-600 mt-3">Prefer a call now? <Link href="/book-expert" className="text-[#F5A623] font-semibold">Book a callback</Link></p>
                        </div>
                    </div>
                </div>

                <div
                    className="mt-12 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-cover bg-top md:bg-center text-white"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(15,23,32,0.75), rgba(15,23,32,0.75)), url('/images/calculator.jpg')",
                    }}
                >
                    <div className="md:flex-1 text-center md:text-left py-3 md:py-6">
                        <h4 className="text-lg md:text-xl font-semibold">Ready to File Your Taxes?</h4>
                        <p className="text-sm text-gray-200 md:text-gray-300">Get started today and maximize your refund with expert support.</p>
                    </div>
                    <div className="w-full md:w-auto md:ml-6">
                        <Link href="/book-expert" className="block w-full md:inline-block md:w-auto bg-[#F5A623] text-[#0f1720] px-6 py-3 rounded-full font-semibold text-center mt-4 md:mt-0 shadow-sm">Book a Call Now</Link>
                    </div>
                </div>
            </div>
            </div>
        </section>
    );
}

export default function ContactSection() {
    return (
        <Suspense>
            <ContactForm />
        </Suspense>
    );
}
