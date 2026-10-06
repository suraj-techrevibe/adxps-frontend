"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AlignRightIcon,
  ChevronRightIcon,
  HandHeartIcon,
  HeartHandshakeIcon,
  HomeIcon,
  SendIcon,
  UsersIcon,
} from "lucide-react";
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
  navLinks?: {
    title: string;
    href: string;
  }[];
}

const DEFAULT_NAV_LINKS = [
  { title: "Home", href: "/" },
  { title: "Community", href: "/#community" },
  { title: "Volunteer", href: "/#volunteer" },
  { title: "Contribute", href: "/#contribute" },
];

function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle === "home") {
    return HomeIcon;
  }

  if (normalizedTitle.includes("community")) {
    return UsersIcon;
  }

  if (normalizedTitle.includes("volunteer")) {
    return HeartHandshakeIcon;
  }

  if (
    normalizedTitle.includes("contribute") ||
    normalizedTitle.includes("donate")
  ) {
    return HandHeartIcon;
  }

  return UsersIcon;
}

export default function KirtanHeader(): React.ReactElement | null {
  const pathname = usePathname();

  const { data: content } =
    useGetSectionContentQuery("header");

  const c = (content?.data ?? {}) as HeaderContent;

  const NAV_LINKS =
    c.navLinks ?? DEFAULT_NAV_LINKS;

  const [lastScrollY, setLastScrollY] =
    useState<number>(0);

  const [showNavbar, setShowNavbar] =
    useState<boolean>(true);

  const [scrolled, setScrolled] =
    useState<boolean>(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

  useEffect(() => {
    function handleScroll() {
      if (isMobileMenuOpen) {
        setShowNavbar(true);
        return;
      }

      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 80);

      if (
        currentScrollY > 72 &&
        currentScrollY > lastScrollY
      ) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    }

    window.addEventListener(
      "scroll",
      handleScroll,
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
  }, [lastScrollY, isMobileMenuOpen]);

  if (pathname !== "/") {
    return null;
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isItemActive = (href: string) => {
    if (href === "/") {
      return true;
    }

    if (
      typeof window !== "undefined" &&
      href.includes("#")
    ) {
      return window.location.hash ===
        href.substring(href.indexOf("#"));
    }

    return false;
  };

  return (
    <header
      className={cn(
        `
          fixed
          left-0
          right-0
          top-0
          flex
          h-18
          items-center
          px-6
          transition-all
          duration-300
          md:px-16
        `,
        isMobileMenuOpen
          ? "z-[40]"
          : "z-50",
        showNavbar || isMobileMenuOpen
          ? "translate-y-0"
          : "-translate-y-full",
        scrolled
          ? "bg-[#F5EDD8] shadow-md"
          : "bg-transparent",
      )}
    >
      {/* ========================= */}
      {/* LOGO */}
      {/* ========================= */}

      <div className="flex flex-1 justify-start">
        <Link
          prefetch={false}
          href="/"
        >
          <div
            className={cn(
              `
                relative
                h-12
                w-28
                transition-opacity
                duration-300
              `,
              scrolled
                ? "opacity-100"
                : "opacity-90",
            )}
          >
            <Image
              src={
                c.logoImage ||
                "/kirtan-saanjh/Kirtan-saanjh-logo-file/horizantel-header-logo-svg-01.svg"
              }
              alt="Kirtan Saanjh"
              fill
              className="object-contain object-left"
            />
          </div>
        </Link>
      </div>

      {/* ========================= */}
      {/* DESKTOP NAVIGATION */}
      {/* ========================= */}

      <nav className="hidden items-center gap-8 lg:flex">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.title}
            prefetch={false}
            href={item.href}
            className={cn(
              `
                text-sm
                font-semibold
                uppercase
                tracking-wide
                transition-colors
                duration-200
              `,
              scrolled
                ? "text-[#1a1a4e] hover:text-[#F7941E]"
                : "text-white/90 hover:text-[#F7941E]",
            )}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      {/* ========================= */}
      {/* MOBILE MENU */}
      {/* ========================= */}

      <div className="flex flex-1 justify-end lg:hidden">
        <Sheet
          open={isMobileMenuOpen}
          onOpenChange={(open) => {
            setIsMobileMenuOpen(open);

            if (open) {
              setShowNavbar(true);
            }
          }}
        >
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center"
            >
              <AlignRightIcon
                className={cn(
                  `
                    h-7
                    w-7
                    cursor-pointer
                    transition-colors
                    duration-200
                  `,
                  scrolled
                    ? "text-[#1a1a4e]"
                    : "text-white/90",
                )}
              />
            </button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="
              z-[60]
              w-[76vw]
              min-w-[300px]
              max-w-[390px]
              overflow-hidden
              border-l
              border-black/[0.06]
              bg-[#FFFDF8]
              p-0
              sm:w-[390px]
              sm:max-w-[390px]
            "
          >
            <SheetHeader className="sr-only">
              <SheetTitle>
                Kirtan Saanjh
              </SheetTitle>

              <SheetDescription>
                One purpose. One community. One heart.
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full">
              <div className="relative flex min-h-[100dvh] w-full flex-col bg-[#FFFDF8]">

                {/* ========================= */}
                {/* MOBILE LOGO */}
                {/* ========================= */}

                <div className="flex items-center px-7 pb-5 pt-7 pr-16">
                  <Link
                    prefetch={false}
                    href="/"
                    onClick={closeMobileMenu}
                    className="flex items-center"
                  >
                    <div className="relative h-[58px] w-[150px]">
                      <Image
                        src={
                          c.logoImage ||
                          "/kirtan-saanjh/Kirtan-saanjh-logo-file/horizantel-header-logo-svg-01.svg"
                        }
                        alt="Kirtan Saanjh"
                        fill
                        className="object-contain object-left"
                      />
                    </div>
                  </Link>
                </div>

                {/* ========================= */}
                {/* INTRO */}
                {/* ========================= */}

                <div className="px-7 pb-5 pt-1">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                        flex
                        h-[62px]
                        w-[62px]
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#FFF1DE]
                      "
                    >
                      <HeartHandshakeIcon
                        className="h-8 w-8 text-[#F7941E]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[18px] font-semibold text-[#1a1a4e]">
                        Welcome!
                      </p>

                      <p className="mt-0.5 text-[13px] leading-5 text-[#8B8B9E]">
                        One purpose. One community.
                        One heart.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mx-7 h-px bg-[#ECE8DF]" />

                {/* ========================= */}
                {/* MOBILE NAVIGATION */}
                {/* ========================= */}

                <nav className="px-6 py-5">
                  <div className="flex flex-col gap-2">
                    {NAV_LINKS.map((item) => {
                      const Icon =
                        getMobileNavIcon(
                          item.title,
                        );

                      const active =
                        isItemActive(item.href);

                      return (
                        <Link
                          key={item.title}
                          prefetch={false}
                          href={item.href}
                          onClick={
                            closeMobileMenu
                          }
                          className={cn(
                            `
                              relative
                              flex
                              min-h-[58px]
                              w-full
                              items-center
                              gap-4
                              rounded-xl
                              px-4
                              transition-all
                              duration-200
                            `,
                            active
                              ? "bg-[#FFF4E5] text-[#F7941E]"
                              : "bg-transparent text-[#1a1a4e] hover:bg-[#FFF8EE]",
                          )}
                        >
                          {/* Active indicator */}
                          {active && (
                            <span
                              className="
                                absolute
                                -left-3
                                top-1/2
                                h-[48px]
                                w-[4px]
                                -translate-y-1/2
                                rounded-full
                                bg-[#F7941E]
                              "
                            />
                          )}

                          {/* Icon */}
                          <span
                            className={cn(
                              `
                                flex
                                h-[42px]
                                w-[42px]
                                shrink-0
                                items-center
                                justify-center
                                rounded-xl
                                shadow-[0_4px_12px_rgba(31,39,87,0.06)]
                              `,
                              active
                                ? "bg-[#FFEED8] text-[#F7941E]"
                                : "bg-[#F8F5EF] text-[#68657A]",
                            )}
                          >
                            <Icon
                              className="h-[23px] w-[23px]"
                              strokeWidth={1.8}
                            />
                          </span>

                          <span className="flex-1 text-[16px] font-medium">
                            {item.title}
                          </span>

                          <ChevronRightIcon
                            className="h-5 w-5 shrink-0 text-[#7B7B8B]"
                            strokeWidth={1.8}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </nav>

                {/* ========================= */}
                {/* COMMUNITY MESSAGE */}
                {/* ========================= */}

                <div className="mx-7 h-px bg-[#ECE8DF]" />

                <div className="px-7 py-6">
                  <div
                    className="
                      rounded-[16px]
                      bg-[#FFF8EE]
                      px-5
                      py-4
                    "
                  >
                    <p className="text-[14px] font-semibold text-[#1a1a4e]">
                      Together in Seva
                    </p>

                    <p className="mt-1 text-[12px] leading-5 text-[#8B829C]">
                      Join the community, volunteer,
                      contribute and help create
                      meaningful connections.
                    </p>
                  </div>
                </div>

                {/* ========================= */}
                {/* BOTTOM BRANDING */}
                {/* ========================= */}

                <div className="mt-auto overflow-hidden">
                  <div
                    className="
                      relative
                      min-h-[160px]
                      w-full
                      overflow-hidden
                      px-10
                      pb-8
                      pt-10
                    "
                  >
                    <div
                      className="
                        pointer-events-none
                        absolute
                        -bottom-[95px]
                        -right-[85px]
                        h-[220px]
                        w-[300px]
                        rounded-[50%]
                        bg-[#FFEFD8]
                      "
                    />

                    <div
                      className="
                        pointer-events-none
                        absolute
                        -bottom-[115px]
                        -right-[10px]
                        h-[200px]
                        w-[290px]
                        rounded-[50%]
                        bg-[#FFF7EB]
                      "
                    />

                    <div className="relative z-10 flex items-end gap-5">
                      <div className="flex flex-col items-center">
                        <SendIcon
                          className="h-7 w-7 rotate-[-15deg] text-[#F7941E]"
                          strokeWidth={1.8}
                        />

                        <div
                          className="
                            mt-1
                            h-[24px]
                            w-[45px]
                            rounded-[50%]
                            border-b
                            border-dashed
                            border-[#F7941E]/40
                          "
                        />
                      </div>

                      <p
                        className="
                          pb-1
                          text-[12px]
                          italic
                          leading-[1.6]
                          text-[#8B829C]
                        "
                      >
                        One Purpose
                        <br />
                        One Community
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}