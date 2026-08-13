"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AlignRightIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@workspace/ui/components/sheet";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { cn } from "@workspace/ui/lib/utils";

interface HeaderContent {
    logoImage?: string;
    navLinks?: { title: string; href: string }[];
}

const DEFAULT_NAV_LINKS = [
    { title: "Home", href: "/" },
    { title: "Community", href: "/#community" },
    { title: "Volunteer", href: "/#volunteer" },
    { title: "Contribute", href: "/#contribute" },
];

export default function KirtanHeader(): React.ReactElement | null {
    const pathname = usePathname();
    const { data: content } = useGetSectionContentQuery("header");
    const c = (content?.data ?? {}) as HeaderContent;
    const NAV_LINKS = c.navLinks ?? DEFAULT_NAV_LINKS;
    const [lastScrollY, setLastScrollY] = useState<number>(0);
    const [showNavbar, setShowNavbar] = useState<boolean>(true);
    const [scrolled, setScrolled] = useState<boolean>(false);

    useEffect(() => {
        function handleScroll() {
            const currentScrollY = window.scrollY;

            setScrolled(currentScrollY > 80);

            if (currentScrollY > 72 && currentScrollY > lastScrollY) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }

            setLastScrollY(currentScrollY);
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    if (pathname !== "/") return null;

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 h-18 px-6 md:px-16 flex items-center transition-all duration-300",
                showNavbar ? "translate-y-0" : "-translate-y-full",
                scrolled
                    ? "bg-[#F5EDD8] shadow-md"
                    : "bg-transparent"
            )}
        >
            <div className="flex-1 flex justify-start">
                <Link prefetch={false} href="/">
                    <div className={cn(
                        "relative w-28 h-12 transition-opacity duration-300",
                        scrolled ? "opacity-100" : "opacity-90"
                    )}>
                        <Image
                            src={c.logoImage || "/kirtan-saanjh/Kirtan-saanjh-logo-file/horizantel-header-logo-svg-01.svg"}
                            alt="Kirtan Saanjh"
                            fill
                            className="object-contain object-left"
                        />
                    </div>
                </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-8">
                {NAV_LINKS.map((item) => (
                    <Link
                        key={item.title}
                        prefetch={false}
                        href={item.href}
                        className={cn(
                            "text-sm font-semibold tracking-wide uppercase transition-colors duration-200",
                            scrolled
                                ? "text-[#1a1a4e] hover:text-[#F7941E]"
                                : "text-white/90 hover:text-[#F7941E]"
                        )}
                    >
                        {item.title}
                    </Link>
                ))}
            </nav>

            <div className="flex-1 flex justify-end lg:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <AlignRightIcon className={cn(
                            "w-7 h-7 cursor-pointer transition-colors duration-200",
                            scrolled ? "text-[#1a1a4e]" : "text-white/90"
                        )} />
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader className="sr-only">
                            <SheetTitle>Kirtan Saanjh</SheetTitle>
                            <SheetDescription>
                                One purpose. One community. One heart.
                            </SheetDescription>
                        </SheetHeader>

                        <ScrollArea className="h-[100dvh] w-full py-12">
                            <div className="flex flex-col gap-6 items-center justify-center">
                                {NAV_LINKS.map((item) => (
                                    <Link
                                        key={item.title}
                                        prefetch={false}
                                        href={item.href}
                                        className="text-base font-semibold tracking-wide uppercase text-[#1a1a4e] hover:text-[#F7941E] transition-colors"
                                    >
                                        {item.title}
                                    </Link>
                                ))}
                            </div>
                        </ScrollArea>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
