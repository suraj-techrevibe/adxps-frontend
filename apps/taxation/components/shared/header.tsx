"use client";

import Link from "next/link";
import Image from "next/image";
import {
  AlignRightIcon,
  CalculatorIcon,
  FileTextIcon,
  HomeIcon,
  LandmarkIcon,
  ReceiptTextIcon,
  SendIcon,
  UserRoundIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu";

import { UserMenu } from "@/components/shared/user-menu";
import { SheetButtons } from "@/components/shared/sheet-buttons";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";

import { cn } from "@workspace/ui/lib/utils";
import { navLinks } from "@/constants/nav-links";
import { domainNavItems } from "@/constants/domain-nav-items";

function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle === "home") {
    return HomeIcon;
  }

  if (normalizedTitle.includes("tax")) {
    return CalculatorIcon;
  }

  if (
    normalizedTitle.includes("return") ||
    normalizedTitle.includes("lodg")
  ) {
    return FileTextIcon;
  }

  if (
    normalizedTitle.includes("invoice") ||
    normalizedTitle.includes("receipt")
  ) {
    return ReceiptTextIcon;
  }

  if (
    normalizedTitle.includes("business") ||
    normalizedTitle.includes("company")
  ) {
    return LandmarkIcon;
  }

  return CalculatorIcon;
}

export function Header() {
  const pathname = usePathname();

  const [lastScrollY, setLastScrollY] = useState<number>(0);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

  useEffect(() => {
    function handleScroll() {
      if (isMobileMenuOpen) {
        setShowNavbar(true);
        return;
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > 72 && currentScrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isPathActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 w-full max-w-[80rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border bg-background transition-transform duration-300",
        isMobileMenuOpen ? "z-[40]" : "z-50",
        showNavbar || isMobileMenuOpen
          ? "translate-y-0"
          : "-translate-y-full",
      )}
    >
      {/* ========================= */}
      {/* LOGO */}
      {/* ========================= */}

      <Link
        prefetch={false}
        href="/"
        className="flex-1"
      >
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK"
          alt="AD Tax"
          width={100}
          height={100}
          className="h-12 w-auto"
        />
      </Link>

      {/* ========================= */}
      {/* DESKTOP NAVIGATION */}
      {/* ========================= */}

      <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
          {navLinks.map((item) => {
            return (
              <NavigationMenuItem key={item.title}>
                <Link
                  prefetch={false}
                  href={item.href}
                  className={navigationMenuTriggerStyle()}
                >
                  {item.title}
                </Link>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      {/* ========================= */}
      {/* RIGHT SIDE */}
      {/* ========================= */}

      <div className="flex flex-1 items-center justify-end gap-2">
        <DomainNavigationPopover
          domainNavItems={domainNavItems}
        />

        <div className="hidden lg:block">
          <UserMenu />
        </div>

        {/* ========================= */}
        {/* MOBILE DRAWER */}
        {/* ========================= */}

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
              className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <AlignRightIcon className="h-7 w-7 cursor-pointer" />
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
              bg-white
              p-0
              sm:w-[390px]
              sm:max-w-[390px]
            "
          >
            <SheetHeader className="sr-only">
              <SheetTitle>
                AD Tax
              </SheetTitle>

              <SheetDescription>
                We Crunch Numbers, So You Don’t Have To
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full">
              <div className="relative flex min-h-[100dvh] w-full flex-col bg-white">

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
                    <Image
                      unoptimized={true}
                      src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK"
                      alt="AD Tax"
                      width={120}
                      height={120}
                      className="h-[50px] w-auto object-contain"
                    />
                  </Link>
                </div>

                {/* ========================= */}
                {/* WELCOME */}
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
                        bg-[#FFF5E6]
                      "
                    >
                      <UserRoundIcon
                        className="h-8 w-8 text-[#F59E0B]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[18px] font-semibold text-[#202758]">
                        Welcome!
                      </p>

                      <p className="mt-0.5 text-[13px] text-[#8B8B9E]">
                        Manage your account &amp; settings
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mx-7 h-px bg-[#ECECF0]" />

                {/* ========================= */}
                {/* MOBILE NAVIGATION */}
                {/* ========================= */}

                <nav className="px-6 py-5">
                  <div className="flex flex-col gap-2">
                    {navLinks.map((item) => {
                      const active = isPathActive(item.href);
                      const Icon = getMobileNavIcon(item.title);

                      return (
                        <Link
                          key={item.title}
                          prefetch={false}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className={`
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
                            ${
                              active
                                ? "bg-[#FFF9ED] text-[#F59E0B]"
                                : "bg-transparent text-[#202758] hover:bg-[#FAFAFC]"
                            }
                          `}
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
                                bg-[#F59E0B]
                              "
                            />
                          )}

                          {/* Icon */}
                          <span
                            className={`
                              flex
                              h-[42px]
                              w-[42px]
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              shadow-[0_4px_12px_rgba(31,39,87,0.06)]
                              ${
                                active
                                  ? "bg-[#FFF5DD] text-[#F59E0B]"
                                  : "bg-[#F8F8FB] text-[#656983]"
                              }
                            `}
                          >
                            <Icon
                              className="h-[23px] w-[23px]"
                              strokeWidth={1.8}
                            />
                          </span>

                          <span className="flex-1 text-[16px] font-medium">
                            {item.title}
                          </span>

                          {/*
                           * No arrow here.
                           * These items are direct links,
                           * not dropdowns.
                           */}
                        </Link>
                      );
                    })}
                  </div>
                </nav>

                {/* ========================= */}
                {/* AUTH */}
                {/* ========================= */}

                <div className="mx-7 h-px bg-[#ECECF0]" />

                <div className="px-6 py-6">
                  <SheetButtons />
                </div>

                {/* ========================= */}
                {/* BOTTOM BRANDING */}
                {/* ========================= */}

                <div className="mt-auto w-full overflow-hidden">
                  <div className="relative flex min-h-[105px] w-full items-center justify-center overflow-hidden px-6 py-5">

                    {/* Decorative background */}
                    <div
                      className="
                        pointer-events-none
                        absolute
                        -bottom-[82px]
                        -right-[55px]
                        h-[150px]
                        w-[250px]
                        rounded-[50%]
                        bg-[#FFF5E2]
                      "
                    />

                    <div
                      className="
                        pointer-events-none
                        absolute
                        -bottom-[100px]
                        right-[15px]
                        h-[145px]
                        w-[230px]
                        rounded-[50%]
                        bg-[#FFF9EE]
                      "
                    />

                    {/* Branding content */}
                    <div className="relative z-10 flex w-full max-w-[190px] items-center justify-center gap-4">

                      {/* Plane */}
                      <div className="flex shrink-0 flex-col items-center justify-center">
                        <SendIcon
                          className="h-6 w-6 rotate-[-15deg] text-[#F59E0B]"
                          strokeWidth={1.8}
                        />

                        <div
                          className="
                            mt-1
                            h-[15px]
                            w-[32px]
                            rounded-[50%]
                            border-b
                            border-dashed
                            border-[#F59E0B]/40
                          "
                        />
                      </div>

                      {/* Text */}
                      <p
                        className="
                          m-0
                          text-left
                          text-[10px]
                          italic
                          leading-[1.6]
                          text-[#8B829C]
                        "
                      >
                        Smarter Tax
                        <br />
                        Simpler Finances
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