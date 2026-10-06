"use client";

import {
  AlignRightIcon,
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
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu";

import { UserMenu } from "@/components/shared/user-menu";
import { SheetButtons } from "@/components/shared/sheet-buttons";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";

import { cn } from "@workspace/ui/lib/utils";
import { navLinks } from "@/constants/nav-links";
import { domainNavItems } from "@/constants/domain-nav-items";

/* ========================================================= */
/* MAIN MOBILE NAV ICONS */
/* ========================================================= */

function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle === "home") {
    return HomeIcon;
  }

  if (normalizedTitle.includes("service")) {
    return SettingsIcon;
  }

  if (normalizedTitle.includes("team")) {
    return UsersIcon;
  }

  if (
    normalizedTitle.includes("career") ||
    normalizedTitle.includes("job")
  ) {
    return BriefcaseBusinessIcon;
  }

  if (
    normalizedTitle.includes("faq") ||
    normalizedTitle.includes("help") ||
    normalizedTitle.includes("support")
  ) {
    return CircleHelpIcon;
  }

  return SettingsIcon;
}

/* ========================================================= */
/* SERVICE SUBMENU ICONS */
/* ========================================================= */

function getSubMenuIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (
    normalizedTitle.includes("travel") ||
    normalizedTitle.includes("booking")
  ) {
    return PlaneIcon;
  }

  if (
    normalizedTitle.includes("education") ||
    normalizedTitle.includes("visa")
  ) {
    return GraduationCapIcon;
  }

  if (
    normalizedTitle.includes("tax") ||
    normalizedTitle.includes("finance")
  ) {
    return CalculatorIcon;
  }

  if (
    normalizedTitle.includes("remittance") ||
    normalizedTitle.includes("money")
  ) {
    return BanknoteIcon;
  }

  if (normalizedTitle.includes("event")) {
    return CalendarDaysIcon;
  }

  if (
    normalizedTitle.includes("it") ||
    normalizedTitle.includes("technology") ||
    normalizedTitle.includes("solution")
  ) {
    return MonitorCogIcon;
  }

  if (
    normalizedTitle.includes("government") ||
    normalizedTitle.includes("business")
  ) {
    return LandmarkIcon;
  }

  if (
    normalizedTitle.includes("consult") ||
    normalizedTitle.includes("partner")
  ) {
    return HandshakeIcon;
  }

  return SettingsIcon;
}

export function Header() {
  const pathname = usePathname();

  const [lastScrollY, setLastScrollY] = useState<number>(0);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);

  const [isServiceOpen, setIsServiceOpen] = useState<boolean>(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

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
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isItemActive = (item: (typeof navLinks)[number]) => {
    if (isPathActive(item.href)) {
      return true;
    }

    return (
      item.subItems?.some((subItem) => isPathActive(subItem.href)) ?? false
    );
  };

  return (
    <header
      id="header"
      className={cn(
        "sticky top-0 w-full bg-background transition-transform duration-300",
        isMobileMenuOpen ? "z-[40]" : "z-50",
        showNavbar || isMobileMenuOpen
          ? "translate-y-0"
          : "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-[80rem] items-center justify-between px-6">

        {/* ================================================= */}
        {/* LOGO */}
        {/* ================================================= */}

        <Link
          prefetch={false}
          href="/"
          className="flex flex-1"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
            alt="AD Express Services"
            width={100}
            height={100}
            priority={true}
            className="h-auto w-10"
          />
        </Link>

        {/* ================================================= */}
        {/* DESKTOP NAVIGATION */}
        {/* ================================================= */}

        <NavigationMenu
          viewport={false}
          className="hidden lg:flex"
        >
          <NavigationMenuList>
            {navLinks.map((item) => {
              if (item.subItems) {
                return (
                  <NavigationMenuItem key={item.title}>
                    <NavigationMenuTrigger className="cursor-pointer">
                      {item.title}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="grid w-[480px] grid-cols-2 gap-2 p-1 xl:w-[560px]">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              prefetch={false}
                              href={subItem.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {subItem.title}
                              </div>

                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {subItem.description}
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              }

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

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}

        <div className="flex flex-1 items-center justify-end gap-2">
          <DomainNavigationPopover
            domainNavItems={domainNavItems}
          />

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

              if (!open) {
                setIsServiceOpen(false);
              }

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
                  AD Express Services
                </SheetTitle>

                <SheetDescription>
                  Comprehensive Solutions for Your Needs
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">
                <div className="relative flex min-h-[100dvh] w-full flex-col bg-white">

                  {/* ================================================= */}
                  {/* MOBILE LOGO */}
                  {/* ================================================= */}

                  <div className="flex items-center px-7 pb-5 pt-7 pr-16">
                    <Link
                      prefetch={false}
                      href="/"
                      onClick={closeMobileMenu}
                      className="flex items-center"
                    >
                      <Image
                        unoptimized={true}
                        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
                        alt="AD Express Services"
                        width={100}
                        height={100}
                        priority={true}
                        className="h-[48px] w-auto object-contain"
                      />
                    </Link>
                  </div>

                  {/* ================================================= */}
                  {/* WELCOME */}
                  {/* ================================================= */}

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

                  {/* ================================================= */}
                  {/* MOBILE NAVIGATION */}
                  {/* ================================================= */}

                  <nav className="px-6 py-5">
                    <div className="flex flex-col gap-2">
                      {navLinks.map((item) => {
                        const active = isItemActive(item);

                        const Icon =
                          getMobileNavIcon(item.title);

                        /*
                         * =============================================
                         * DROPDOWN ITEM
                         * =============================================
                         */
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
                                  className={`
                                    relative
                                    flex
                                    min-h-[58px]
                                    w-full
                                    items-center
                                    gap-4
                                    rounded-xl
                                    px-4
                                    text-left
                                    transition-all
                                    duration-200
                                    ${
                                      active
                                        ? "bg-[#FFF9ED] text-[#F59E0B]"
                                        : "bg-transparent text-[#202758] hover:bg-[#FAFAFC]"
                                    }
                                  `}
                                >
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

                                  {/* Only the expandable parent gets an arrow */}
                                  {isServiceOpen ? (
                                    <ChevronUpIcon
                                      className="h-5 w-5 shrink-0 text-[#7B7B8B]"
                                      strokeWidth={1.8}
                                    />
                                  ) : (
                                    <ChevronDownIcon
                                      className="h-5 w-5 shrink-0 text-[#7B7B8B]"
                                      strokeWidth={1.8}
                                    />
                                  )}
                                </button>
                              </CollapsibleTrigger>

                              <CollapsibleContent>
                                <div className="flex flex-col gap-1 py-2 pl-[54px] pr-1">

                                  {item.subItems.map((subItem) => {
                                    const subItemActive =
                                      isPathActive(subItem.href);

                                    const SubIcon =
                                      getSubMenuIcon(
                                        subItem.title,
                                      );

                                    return (
                                      <Link
                                        key={subItem.title}
                                        prefetch={false}
                                        href={subItem.href}
                                        onClick={closeMobileMenu}
                                        className={`
                                          flex
                                          min-h-[42px]
                                          w-full
                                          items-center
                                          gap-3
                                          rounded-lg
                                          px-3
                                          py-2
                                          transition-colors
                                          ${
                                            subItemActive
                                              ? "bg-[#FFF9ED] font-medium text-[#F59E0B]"
                                              : "text-[#57577E] hover:bg-[#FAFAFC] hover:text-[#F59E0B]"
                                          }
                                        `}
                                      >
                                        <span
                                          className={`
                                            flex
                                            h-8
                                            w-8
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-lg
                                            ${
                                              subItemActive
                                                ? "bg-[#FFF3D8] text-[#F59E0B]"
                                                : "bg-[#F8F8FB] text-[#77778D]"
                                            }
                                          `}
                                        >
                                          <SubIcon
                                            className="h-[17px] w-[17px]"
                                            strokeWidth={1.8}
                                          />
                                        </span>

                                        <span className="flex-1 text-[13px] font-medium">
                                          {subItem.title}
                                        </span>

                                        {/*
                                          No arrow here because
                                          submenu entries are direct links.
                                        */}
                                      </Link>
                                    );
                                  })}

                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          );
                        }

                        /*
                         * =============================================
                         * DIRECT NAV ITEM
                         * =============================================
                         */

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
                              No arrow:
                              Home, Team, Career, FAQs, etc.
                              are direct links.
                            */}
                          </Link>
                        );
                      })}
                    </div>
                  </nav>

                  {/* ================================================= */}
                  {/* AUTH SECTION */}
                  {/* ================================================= */}

                  <div className="mx-7 h-px bg-[#ECECF0]" />

                  <div className="px-6 py-6">
                    <SheetButtons />
                  </div>

                  {/* ================================================= */}
                  {/* BOTTOM BRANDING */}
                  {/* ================================================= */}

                  <div className="mt-auto w-full overflow-hidden">
                    <div className="relative flex min-h-[105px] w-full items-center justify-center overflow-hidden px-6 py-5">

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

                      <div className="relative z-10 flex w-full max-w-[190px] items-center justify-center gap-4">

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