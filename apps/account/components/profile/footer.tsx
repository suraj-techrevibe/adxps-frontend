'use client';

import Link from "next/link";
import { Facebook, MessageCircle, Music2, Instagram, ArrowUp } from "lucide-react";
import Image from "next/image";

export function SiteFooter() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <footer className="border-t border-gray-400">
            <div>
                {/* ── Main row ── */}
                <div className="max-w-7xl mx-auto px-6 py-7 flex flex-wrap items-center justify-between gap-6">

                    {/* Brand */}
                    <div className="flex items-center gap-2.5">
                        <Link prefetch={false} href="/" className="flex-1">
                            <Image
                                unoptimized={true}
                                src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
                                alt="logo"
                                width={100}
                                height={100}
                                priority={true}
                                className="w-10 h-auto"
                            />
                        </Link>
                    </div>

                    {/* Phone */}
                    <p className="text-sm text-gray-700 font-medium">1234-56789</p>

                    {/* Address */}
                    <p className="text-sm text-gray-700 font-medium">123 Anywhere St, Citty</p>

                    {/* Scroll to top */}
                    <button
                        onClick={scrollToTop}
                        className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-amber-400 hover:text-amber-400 transition-colors"
                    >
                        <ArrowUp size={15} strokeWidth={2} />
                    </button>
                </div>

                {/* ── Bottom bar ── */}
                <div className="border-t w-[80%] mx-auto border-gray-400">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-6">

                        <p className="text-xs text-gray-500">© 2025 ADXPS</p>

                        <div className="flex items-center gap-6">
                            <Link
                                href="/terms"
                                className="text-xs text-gray-700 font-medium hover:text-amber-500 transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                        <div>
                            <Link
                                href="/privacy"
                                className="text-xs text-gray-700 font-medium hover:text-amber-500 transition-colors"
                            >
                                Privacy Policy
                            </Link>
                        </div>

                        {/* Social icons */}
                        <div className="flex items-center gap-3 text-gray-800">
                            <Link href="#" className="hover:text-amber-500 transition-colors">
                                <Facebook size={18} strokeWidth={1.7} />
                            </Link>
                            <Link href="#" className="hover:text-amber-500 transition-colors">
                                <MessageCircle size={18} strokeWidth={1.7} />
                            </Link>
                            <Link href="#" className="hover:text-amber-500 transition-colors">
                                <Music2 size={18} strokeWidth={1.7} />
                            </Link>
                            <Link href="#" className="hover:text-amber-500 transition-colors">
                                <Instagram size={18} strokeWidth={1.7} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}