"use client";

import {
  AlignRightIcon,
  BookOpenIcon,
  BriefcaseBusinessIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CircleHelpIcon,
  GraduationCapIcon,
  HomeIcon,
  LandmarkIcon,
  SendIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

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

import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";

import { UserMenu } from "@/components/shared/user-menu";
import { SheetButtons } from "@/components/shared/sheet-buttons";
import { navLinks } from "@/constants/nav-links";
import { domainNavItems } from "@/constants/domain-nav-items";

function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle === "home") {
    return HomeIcon;
  }

  if (normalizedTitle.includes("visa")) {
    return LandmarkIcon;
  }

  if (normalizedTitle.includes("education")) {
    return GraduationCapIcon;
  }

  if (normalizedTitle.includes("rpl")) {
    return BookOpenIcon;
  }

  if (normalizedTitle.includes("finance")) {
    return BriefcaseBusinessIcon;
  }

  if (normalizedTitle.includes("insurance")) {
    return ShieldCheckIcon;
  }

  if (normalizedTitle.includes("refusal")) {
    return CircleHelpIcon;
  }

  return BookOpenIcon;
}

export function Header() {
  const pathname = usePathname();

  const [isServiceOpen, setIsServiceOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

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
      className={`sticky top-0 w-full border-b border-black/[0.05] bg-[#fffaf1] shadow-[0_2px_12px_rgba(0,0,0,0.05)] ${
        isMobileMenuOpen ? "z-[40]" : "z-[100]"
      }`}
    >
      <div className="relative mx-auto flex h-16 w-full max-w-[80rem] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 md:px-8 min-[1200px]:h-[82px] min-[1200px]:px-6">
        {/* LOGO */}
        <Link
          prefetch={false}
          href="/"
          aria-label="AD Consult home"
          className="flex shrink-0 items-center"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
            alt="AD Consult"
            width={100}
            height={100}
            priority={true}
            className="h-auto w-[44px] sm:w-[48px] md:w-[52px] min-[1200px]:w-[64px]"
          />
        </Link>

        {/* ========================= */}
        {/* DESKTOP NAVIGATION */}
        {/* ========================= */}

        <div className="hidden min-[1200px]:absolute min-[1200px]:bottom-0 min-[1200px]:left-[145px] min-[1200px]:right-[250px] min-[1200px]:top-0 min-[1200px]:flex min-[1200px]:items-center min-[1200px]:justify-center">
          <NavigationMenu
            viewport={false}
            className="flex w-full max-w-full justify-center"
          >
            <NavigationMenuList className="flex w-full items-center justify-center gap-0 min-[1300px]:gap-0.5 min-[1400px]:gap-1">
              {navLinks.map((item) => {
                const active = isItemActive(item);

                if (item.subItems) {
                  return (
                    <NavigationMenuItem key={item.title}>
                      <NavigationMenuTrigger
                        className={`h-[46px] cursor-pointer whitespace-nowrap rounded-[8px] border-0 bg-transparent px-2.5 text-[13px] font-medium shadow-none transition-all hover:bg-[#fff5e8] focus:bg-[#fff5e8] min-[1300px]:px-3 min-[1300px]:text-[14px] min-[1450px]:px-4 min-[1450px]:text-[15px] ${
                          active
                            ? "bg-[#FFF0D0] text-[#A85D00] hover:bg-[#FFF0D0] focus:bg-[#FFF0D0]"
                            : "text-[#514D83] hover:text-[#2b2768]"
                        }`}
                      >
                        {item.title}
                      </NavigationMenuTrigger>

                      <NavigationMenuContent>
                        <ul className="grid w-[240px] gap-2 rounded-xl bg-white p-2 shadow-xl">
                          {item.subItems.map((subItem) => {
                            const subItemActive = isPathActive(subItem.href);

                            return (
                              <li key={subItem.title}>
                                <Link
                                  prefetch={false}
                                  href={subItem.href}
                                  className={`block select-none rounded-lg p-3 text-sm font-medium leading-none no-underline outline-none transition-colors ${
                                    subItemActive
                                      ? "bg-[#FFF0D0] text-[#A85D00]"
                                      : "text-[#2b2768] hover:bg-[#fff5e8]"
                                  }`}
                                >
                                  {subItem.title}
                                </Link>
                              </li>
                            );
                          })}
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
                      className={`inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-[8px] border-0 px-2.5 text-[13px] font-medium shadow-none transition-all min-[1300px]:px-3 min-[1300px]:text-[14px] min-[1450px]:px-4 min-[1450px]:text-[15px] ${
                        active
                          ? "bg-[#FFF0D0] text-[#A85D00]"
                          : "bg-transparent text-[#514D83] hover:bg-[#fff5e8] hover:text-[#2b2768]"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* ========================= */}
        {/* RIGHT SIDE HEADER */}
        {/* ========================= */}

        <div className="ml-auto flex min-w-0 items-center justify-end gap-1.5 sm:gap-2 min-[1200px]:gap-2.5">
          <div className="flex shrink-0 items-center">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          <div className="hidden shrink-0 items-center min-[1200px]:flex">
            <UserMenu />
          </div>

          {/* ========================= */}
          {/* MOBILE MENU */}
          {/* ========================= */}

          <Sheet
            open={isMobileMenuOpen}
            onOpenChange={(open) => {
              setIsMobileMenuOpen(open);

              if (!open) {
                setIsServiceOpen(false);
              }
            }}
          >
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="ml-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#2b2768] transition-colors hover:bg-[#fff0db] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F29120]/40 sm:h-11 sm:w-11 min-[1200px]:hidden"
              >
                <AlignRightIcon className="h-6 w-6 sm:h-[26px] sm:w-[26px]" />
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
                <SheetTitle>AD Consult</SheetTitle>

                <SheetDescription>
                  Education, visa and consultation services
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
                        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
                        alt="AD Consult"
                        width={120}
                        height={120}
                        className="h-[48px] w-auto object-contain"
                      />
                    </Link>
                  </div>

                  {/* ========================= */}
                  {/* WELCOME SECTION */}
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
                          bg-[#F6F4FB]
                        "
                      >
                        <UserRoundIcon
                          className="h-8 w-8 text-[#2B2768]"
                          strokeWidth={1.8}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[18px] font-semibold text-[#2B2768]">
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
                  {/* NAVIGATION */}
                  {/* ========================= */}

                  <nav className="px-6 py-5">
                    <div className="flex flex-col gap-2">
                      {navLinks.map((item) => {
                        const active = isItemActive(item);
                        const Icon = getMobileNavIcon(item.title);

                        /*
                         * Only items with subItems get
                         * a dropdown arrow.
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
                                        : "bg-transparent text-[#2B2768] hover:bg-[#FAFAFC]"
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
                                          : "bg-[#F8F8FB] text-[#57577E]"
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
                                <div className="ml-[58px] flex flex-col py-2">
                                  {item.subItems.map((subItem) => {
                                    const subItemActive =
                                      isPathActive(subItem.href);

                                    return (
                                      <Link
                                        key={subItem.title}
                                        prefetch={false}
                                        href={subItem.href}
                                        onClick={closeMobileMenu}
                                        className={`
                                          rounded-lg
                                          px-3
                                          py-2.5
                                          text-[14px]
                                          transition-colors
                                          ${
                                            subItemActive
                                              ? "font-medium text-[#F59E0B]"
                                              : "text-[#57577E] hover:bg-[#FAFAFC] hover:text-[#F59E0B]"
                                          }
                                        `}
                                      >
                                        {subItem.title}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          );
                        }

                        /*
                         * Normal links:
                         * no dropdown arrow,
                         * no right chevron.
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
                                  : "bg-transparent text-[#2B2768] hover:bg-[#FAFAFC]"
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
                                    : "bg-[#F8F8FB] text-[#57577E]"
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
                          </Link>
                        );
                      })}
                    </div>
                  </nav>

                  {/* ========================= */}
                  {/* AUTH SECTION */}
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
                          Better Guidance
                          <br />
                          Brighter Futures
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