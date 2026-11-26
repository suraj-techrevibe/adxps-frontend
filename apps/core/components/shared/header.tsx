"use client";

import {
  AlignRightIcon,
  ArrowRight,
  BanknoteIcon,
  BriefcaseBusinessIcon,
  CalendarDaysIcon,
  CalculatorIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CircleHelpIcon,
  GraduationCapIcon,
  HandshakeIcon,
  HomeIcon,
  LandmarkIcon,
  MonitorCogIcon,
  PlaneIcon,
  SendIcon,
  SettingsIcon,
  UsersIcon,
  UserRoundIcon,
} from "lucide-react";

import Link from "next/link";
import Image from "next/image";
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@workspace/ui/components/collapsible";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@workspace/ui/components/navigation-menu";

import { SheetButtons } from "@/components/shared/sheet-buttons";
import { UserMenu } from "@/components/shared/user-menu";
import { ScrollArea } from "@workspace/ui/components/scroll-area";

// ==========================================
// RESTORED IMPORTS FOR BUSINESS HUB MODULE
// ==========================================
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";
import { domainNavItems } from "@/constants/domain-nav-items";

import { cn } from "@workspace/ui/lib/utils";
import { navLinks } from "@/constants/nav-links";

/* ========================================================= */
/* MAIN MOBILE NAV ICONS */
/* ========================================================= */
function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();
  if (normalizedTitle === "home") return HomeIcon;
  if (normalizedTitle.includes("service")) return SettingsIcon;
  if (normalizedTitle.includes("team")) return UsersIcon;
  if (normalizedTitle.includes("career") || normalizedTitle.includes("job")) return BriefcaseBusinessIcon;
  if (normalizedTitle.includes("faq") || normalizedTitle.includes("help") || normalizedTitle.includes("support")) return CircleHelpIcon;
  return SettingsIcon;
}

/* ========================================================= */
/* SERVICE SUBMENU ICONS & COLORS */
/* ========================================================= */
function getServiceStyle(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle.includes("travel") || normalizedTitle.includes("booking")) {
    return { Icon: PlaneIcon, bg: "bg-orange-50", text: "text-orange-500" };
  }
  if (normalizedTitle.includes("education") || normalizedTitle.includes("visa")) {
    return { Icon: GraduationCapIcon, bg: "bg-blue-50", text: "text-blue-500" };
  }
  if (normalizedTitle.includes("tax") || normalizedTitle.includes("finance")) {
    return { Icon: CalculatorIcon, bg: "bg-green-50", text: "text-green-500" };
  }
  if (normalizedTitle.includes("remittance") || normalizedTitle.includes("money")) {
    return { Icon: BanknoteIcon, bg: "bg-purple-50", text: "text-purple-500" };
  }
  if (normalizedTitle.includes("event")) {
    return { Icon: CalendarDaysIcon, bg: "bg-pink-50", text: "text-pink-500" };
  }
  if (normalizedTitle.includes("it") || normalizedTitle.includes("technology") || normalizedTitle.includes("solution")) {
    return { Icon: MonitorCogIcon, bg: "bg-yellow-50", text: "text-yellow-600" };
  }
  if (normalizedTitle.includes("government") || normalizedTitle.includes("business")) {
    return { Icon: LandmarkIcon, bg: "bg-slate-50", text: "text-slate-500" };
  }
  if (normalizedTitle.includes("consult") || normalizedTitle.includes("partner")) {
    return { Icon: HandshakeIcon, bg: "bg-teal-50", text: "text-teal-500" };
  }
  return { Icon: SettingsIcon, bg: "bg-gray-50", text: "text-gray-500" };
}

/* ========================================================= */
/* HEADER COMPONENT */
/* ========================================================= */
export function Header() {
  const pathname = usePathname();

  const [lastScrollY, setLastScrollY] = useState<number>(0);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);
  const [isServiceOpen, setIsServiceOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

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

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastScrollY, isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServiceOpen(false);
  };

  const isPathActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isItemActive = (item: (typeof navLinks)[number]) => {
    if (isPathActive(item.href)) return true;
    return item.subItems?.some((subItem) => isPathActive(subItem.href)) ?? false;
  };

  return (
    <header
      id="header"
      className={cn(
        "sticky top-0 w-full px-4 pt-4 transition-transform duration-300",
        isMobileMenuOpen ? "z-[40]" : "z-50",
        showNavbar || isMobileMenuOpen ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[80rem] items-center justify-between rounded-2xl border border-foreground/10 bg-background px-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">

        {/* ================================================= */}
        {/* LOGO */}
        {/* ================================================= */}
        <div className="flex flex-1 items-center">
          <Link prefetch={false} href="/" className="flex items-center gap-2">
            <Image
              unoptimized={true}
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
              alt="AD Express Services Logo"
              width={100}
              height={100}
              priority={true}
              className="h-10 w-auto object-contain"
            />
            <span className="text-xl font-bold text-[#1A1B3A] tracking-tight hidden sm:block whitespace-nowrap">
              AD Express Services
            </span>
          </Link>
        </div>

        {/* ================================================= */}
        {/* DESKTOP NAVIGATION */}
        {/* ================================================= */}
        <NavigationMenu
          viewport={false}
          className="hidden lg:flex static bg-background rounded-full px-2 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-foreground/10"
        >
          <NavigationMenuList className="gap-1">
            {navLinks.map((item) => {
              const active = isItemActive(item);

              if (item.subItems) {
                const half = Math.ceil(item.subItems.length / 2);

                const renderServiceCard = (subItem: {
                  title: string;
                  description: string;
                  href: string;
                }) => {
                  const { Icon, bg, text } = getServiceStyle(subItem.title);

                  return (
                    <Link
                      key={subItem.title}
                      prefetch={false}
                      href={subItem.href}
                      className="group flex items-start gap-4 rounded-xl p-3 -mx-3 transition-colors hover:bg-gray-50"
                    >
                      <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", bg, text)}>
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div className="text-[14px] font-semibold text-[#1A1B3A]">
                            {subItem.title}
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-[#C2570B] transition-all" />
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-gray-500">
                          {subItem.description}
                        </p>
                      </div>
                    </Link>
                  );
                };

                return (
                  <NavigationMenuItem key={item.title} className="static">
                    <NavigationMenuTrigger
                      className={cn(
                        "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors bg-transparent hover:bg-gray-50 hover:text-[#C2570B] focus:bg-gray-50 focus:text-[#C2570B] data-[state=open]:bg-[#FFF0DF] data-[state=open]:text-[#B45309] data-[state=open]:hover:bg-[#FFF0DF] data-[state=open]:hover:text-[#B45309]",
                        active ? "bg-[#FFF0DF] text-[#B45309] hover:bg-[#FFF0DF] hover:text-[#B45309]" : "text-gray-600"
                      )}
                    >
                      {item.title}
                    </NavigationMenuTrigger>

                    {/* ================================================= */}
                    {/* UNIFIED DROPDOWN - NO CARD INSIDE CARD */}
                    {/* ================================================= */}
                    <NavigationMenuContent className="left-1/2 -translate-x-1/2 group-data-[viewport=false]/navigation-menu:mt-4 group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:border-foreground/10">
                      <div className="w-[840px] p-6">
                        <div className="grid grid-cols-3 gap-6">

                          {/* COLUMN 1: INTRO TEXT */}
                          <div className="flex flex-col border-r border-foreground/10 pr-6">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                              OUR SERVICES
                            </span>
                            <h2 className="mt-1 text-[22px] font-bold leading-tight text-[#1A1B3A]">
                              Everything you need,{" "}
                              <span className="text-[#B45309]">in one place</span>
                            </h2>
                            <p className="mt-2 text-[13px] leading-relaxed text-gray-500">
                              From travel to taxation, education to technology — we provide
                              trusted services to support your journey, every step of the way.
                            </p>

                          </div>

                          {/* COLUMN 2: FIRST HALF OF SERVICES */}
                          <div className="flex flex-col gap-1">
                            {item.subItems.slice(0, half).map(renderServiceCard)}
                          </div>

                          {/* COLUMN 3: SECOND HALF OF SERVICES */}
                          <div className="flex flex-col gap-1">
                            {item.subItems.slice(half).map(renderServiceCard)}
                          </div>

                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              }

              return (
                <NavigationMenuItem key={item.title} className="static">
                  <Link
                    prefetch={false}
                    href={item.href}
                    className={cn(
                      "block rounded-full px-5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#FFF0DF] text-[#B45309]"
                        : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item.title}
                  </Link>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}
        <div className="flex flex-1 items-center justify-end gap-3">

          {/* RESTORED: DOMAIN NAVIGATION POPOVER (BUSINESS HUB) */}
          <div className="block text-gray-600 [&_button:hover]:text-[#C2570B]">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          {/* Desktop Auth: UserMenu (login/signup buttons when logged out, avatar dropdown when logged in) */}
          <div className="hidden lg:block">
            <UserMenu />
          </div>

          {/* ================================================= */}
          {/* MOBILE DRAWER */}
          {/* ================================================= */}
          <Sheet
            open={isMobileMenuOpen}
            onOpenChange={(open) => {
              setIsMobileMenuOpen(open);
              if (!open) setIsServiceOpen(false);
              if (open) setShowNavbar(true);
            }}
          >
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center lg:hidden text-gray-700"
              >
                <AlignRightIcon className="h-7 w-7 cursor-pointer" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="z-[60] w-[76vw] min-w-[300px] max-w-[390px] overflow-hidden border-l border-black/[0.06] bg-background p-0 sm:w-[390px] sm:max-w-[390px]"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>AD Express Services</SheetTitle>
                <SheetDescription>Comprehensive Solutions for Your Needs</SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">
                <div className="relative flex min-h-[100dvh] w-full flex-col bg-background">

                  {/* MOBILE LOGO */}
                  <div className="flex items-center px-7 pb-5 pt-7 pr-16">
                    <Link prefetch={false} href="/" onClick={closeMobileMenu} className="flex items-center gap-2">
                      <Image
                        unoptimized={true}
                        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
                        alt="AD Express Services Logo"
                        width={100}
                        height={100}
                        priority={true}
                        className="h-[48px] w-auto object-contain"
                      />
                      <span className="text-xl font-bold text-[#1A1B3A]">AD Express Services</span>
                    </Link>
                  </div>

                  {/* WELCOME */}
                  <div className="px-7 pb-5 pt-1">
                    <div className="flex items-center gap-4">
                      <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full bg-[#FFF0DF]">
                        <UserRoundIcon className="h-8 w-8 text-[#C2570B]" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[18px] font-semibold text-[#1A1B3A]">Welcome!</p>
                        <p className="mt-0.5 text-[13px] text-gray-500">Manage your account &amp; settings</p>
                      </div>
                    </div>
                  </div>

                  <div className="mx-7 h-px bg-gray-100" />

                  {/* MOBILE NAVIGATION */}
                  <nav className="px-6 py-5">
                    <div className="flex flex-col gap-2">
                      {navLinks.map((item) => {
                        const active = isItemActive(item);
                        const Icon = getMobileNavIcon(item.title);

                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="w-full"
                              open={isServiceOpen}
                              onOpenChange={setIsServiceOpen}
                            >
                              <CollapsibleTrigger asChild>
                                <button
                                  type="button"
                                  className={cn(
                                    "relative flex min-h-[58px] w-full items-center gap-4 rounded-xl px-4 text-left transition-all duration-200",
                                    active ? "bg-[#FFF0DF] text-[#B45309]" : "bg-transparent text-[#1A1B3A] hover:bg-gray-50"
                                  )}
                                >
                                  {active && (
                                    <span className="absolute -left-3 top-1/2 h-[48px] w-[4px] -translate-y-1/2 rounded-full bg-[#FF8A00]" />
                                  )}
                                  <span className={cn(
                                    "flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.04)]",
                                    active ? "bg-[#FFEAD1] text-[#C2570B]" : "bg-gray-50 text-gray-500"
                                  )}>
                                    <Icon className="h-[23px] w-[23px]" strokeWidth={1.8} />
                                  </span>
                                  <span className="flex-1 text-[16px] font-medium">{item.title}</span>
                                  {isServiceOpen ? (
                                    <ChevronUpIcon className="h-5 w-5 shrink-0 text-gray-400" strokeWidth={1.8} />
                                  ) : (
                                    <ChevronDownIcon className="h-5 w-5 shrink-0 text-gray-400" strokeWidth={1.8} />
                                  )}
                                </button>
                              </CollapsibleTrigger>
                              <CollapsibleContent>
                                <div className="flex flex-col gap-1 py-2 pl-[54px] pr-1">
                                  {item.subItems.map((subItem) => {
                                    const subItemActive = isPathActive(subItem.href);
                                    const { Icon: SubIcon, bg, text } = getServiceStyle(subItem.title);

                                    return (
                                      <Link
                                        key={subItem.title}
                                        prefetch={false}
                                        href={subItem.href}
                                        onClick={closeMobileMenu}
                                        className={cn(
                                          "flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                                          subItemActive
                                            ? "bg-[#FFF0DF] font-medium text-[#B45309]"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-[#C2570B]"
                                        )}
                                      >
                                        <span className={cn(
                                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                                          subItemActive ? "bg-[#FFEAD1] text-[#C2570B]" : cn(bg, text)
                                        )}>
                                          <SubIcon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                                        </span>
                                        <span className="flex-1 text-[13px] font-medium">{subItem.title}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          );
                        }

                        return (
                          <Link
                            key={item.title}
                            prefetch={false}
                            href={item.href}
                            onClick={closeMobileMenu}
                            className={cn(
                              "relative flex min-h-[58px] w-full items-center gap-4 rounded-xl px-4 transition-all duration-200",
                              active ? "bg-[#FFF0DF] text-[#B45309]" : "bg-transparent text-[#1A1B3A] hover:bg-gray-50"
                            )}
                          >
                            {active && (
                              <span className="absolute -left-3 top-1/2 h-[48px] w-[4px] -translate-y-1/2 rounded-full bg-[#FF8A00]" />
                            )}
                            <span className={cn(
                              "flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.04)]",
                              active ? "bg-[#FFEAD1] text-[#C2570B]" : "bg-gray-50 text-gray-500"
                            )}>
                              <Icon className="h-[23px] w-[23px]" strokeWidth={1.8} />
                            </span>
                            <span className="flex-1 text-[16px] font-medium">{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </nav>

                  <div className="mx-7 h-px bg-gray-100" />

                  {/* AUTH SECTION */}
                  <div className="px-6 py-6">
                    <SheetButtons />
                  </div>

                  {/* BOTTOM BRANDING */}
                  <div className="mt-auto w-full overflow-hidden">
                    <div className="relative flex min-h-[105px] w-full items-center justify-center overflow-hidden px-6 py-5">
                      <div className="pointer-events-none absolute -bottom-[82px] -right-[55px] h-[150px] w-[250px] rounded-[50%] bg-[#FFF0DF]" />
                      <div className="pointer-events-none absolute -bottom-[100px] right-[15px] h-[145px] w-[230px] rounded-[50%] bg-[#FFF9EE]" />
                      <div className="relative z-10 flex w-full max-w-[190px] items-center justify-center gap-4">
                        <div className="flex shrink-0 flex-col items-center justify-center">
                          <SendIcon className="h-6 w-6 rotate-[-15deg] text-[#FF8A00]" strokeWidth={1.8} />
                          <div className="mt-1 h-[15px] w-[32px] rounded-[50%] border-b border-dashed border-[#FF8A00]/40" />
                        </div>
                        <p className="m-0 text-left text-[10px] italic leading-[1.6] text-gray-400">
                          Easy Services
                          <br />
                          Smarter Solutions
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
