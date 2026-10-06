"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  AlignRightIcon,
  CalendarCheck2Icon,
  CalendarDaysIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CircleHelpIcon,
  HomeIcon,
  PhoneIcon,
  SendIcon,
  UserRoundIcon,
} from "lucide-react";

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

import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";

import { UserMenu } from "@/components/shared/user-menu";
import { SheetButtons } from "@/components/shared/sheet-buttons";

import { navLinks } from "@/constants/nav-links";
import { domainNavItems } from "@/constants/domain-nav-items";

/*
 * Mobile menu icon helper.
 * It uses the navigation title so we don't need to change navLinks.
 */
function getMobileNavIcon(title: string) {
  const normalizedTitle = title.toLowerCase().trim();

  if (normalizedTitle === "home") {
    return HomeIcon;
  }

  if (
    normalizedTitle.includes("plan") ||
    normalizedTitle.includes("booking")
  ) {
    return CalendarDaysIcon;
  }

  if (
    normalizedTitle === "events" ||
    normalizedTitle.includes("event")
  ) {
    return CalendarCheck2Icon;
  }

  if (
    normalizedTitle.includes("contact") ||
    normalizedTitle.includes("phone")
  ) {
    return PhoneIcon;
  }

  if (
    normalizedTitle.includes("faq") ||
    normalizedTitle.includes("help")
  ) {
    return CircleHelpIcon;
  }

  return CalendarDaysIcon;
}

export function Header() {
  const pathname = usePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

  const [openMobileSubmenu, setOpenMobileSubmenu] =
    useState<string | null>(null);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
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
      item.subItems?.some((subItem) => isPathActive(subItem.href)) ??
      false
    );
  };

  return (
    <header
      className={`sticky top-0 w-full border-b border-border bg-background ${
        isMobileMenuOpen ? "z-40" : "z-50"
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-[80rem] items-center justify-between px-6">

        {/* ===================================================== */}
        {/* LOGO */}
        {/* ===================================================== */}

        <Link
          prefetch={false}
          href="/"
          className="flex flex-1"
        >
          <Image
            unoptimized={true}
            src="/images/event_logo.png"
            alt="AD Events"
            width={100}
            height={100}
            className="h-11 w-auto"
          />
        </Link>

        {/* ===================================================== */}
        {/* DESKTOP NAVIGATION */}
        {/* ===================================================== */}

        <NavigationMenu
          viewport={false}
          className="hidden lg:flex"
        >
          <NavigationMenuList>
            {navLinks.map((item) => {
              if (item.subItems) {
                return (
                  <NavigationMenuItem key={item.title}>
                    <Link
                      prefetch={false}
                      href={item.href}
                    >
                      <NavigationMenuTrigger>
                        {item.title}
                      </NavigationMenuTrigger>
                    </Link>

                    <NavigationMenuContent>
                      <ul className="grid w-[240px] gap-2">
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

        {/* ===================================================== */}
        {/* RIGHT HEADER ITEMS */}
        {/* ===================================================== */}

        <div className="flex flex-1 items-center justify-end gap-2">

          <DomainNavigationPopover
            domainNavItems={domainNavItems}
          />

          {/* Desktop only */}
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
                setOpenMobileSubmenu(null);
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
                w-[74vw]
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
                <SheetTitle>AD Events</SheetTitle>

                <SheetDescription>
                  Your Premier Event Planning Destination
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">
                <div className="relative flex min-h-[100dvh] w-full flex-col bg-white">

                  {/* ========================================= */}
                  {/* MOBILE BRAND / LOGO */}
                  {/* ========================================= */}

                  <div className="flex items-center px-7 pb-5 pt-7 pr-16">
                    <Link
                      prefetch={false}
                      href="/"
                      onClick={closeMobileMenu}
                      className="flex items-center"
                    >
                      <Image
                        unoptimized={true}
                        src="/images/event_logo.png"
                        alt="AD Events"
                        width={170}
                        height={70}
                        className="h-[48px] w-auto object-contain"
                      />
                    </Link>
                  </div>

                  {/* ========================================= */}
                  {/* WELCOME / ACCOUNT */}
                  {/* ========================================= */}

                  <div className="px-7 pb-5 pt-1">
                    <div className="flex items-center gap-4">

                      {/* Avatar */}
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
                          className="h-8 w-8 text-[#202758]"
                          strokeWidth={1.8}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[18px] font-semibold text-[#202758]">
                          Welcome!
                        </p>

                        <p className="mt-0.5 text-[13px] text-[#8B8B9E]">
                          Manage your account &amp; Settings
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="mx-7 h-px bg-[#ECECF0]" />

                  {/* ========================================= */}
                  {/* MOBILE NAVIGATION */}
                  {/* ========================================= */}

                  <nav className="px-6 py-5">
                    <div className="flex flex-col gap-2">

                      {navLinks.map((item) => {
                        const active = isItemActive(item);

                        const Icon = getMobileNavIcon(
                          item.title,
                        );

                        /*
                         * =====================================
                         * ITEM WITH SUBMENU
                         * =====================================
                         */
                        if (item.subItems) {
                          const submenuOpen =
                            openMobileSubmenu === item.title;

                          return (
                            <Collapsible
                              key={item.title}
                              open={submenuOpen}
                              onOpenChange={(open) => {
                                setOpenMobileSubmenu(
                                  open ? item.title : null,
                                );
                              }}
                              className="w-full"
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
                                        ? "bg-[#FFF9ED] text-[#F5A000]"
                                        : "bg-transparent text-[#202758] hover:bg-[#FAFAFC]"
                                    }
                                  `}
                                >
                                  {/* Active left marker */}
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
                                        bg-[#FFA500]
                                      "
                                    />
                                  )}

                                  {/* Icon background */}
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
                                          ? "bg-[#FFF8E9] text-[#F5A000]"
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

                                  {submenuOpen ? (
                                    <ChevronDownIcon
                                      className="h-5 w-5 text-[#7B7B8B]"
                                      strokeWidth={1.8}
                                    />
                                  ) : (
                                    <ChevronRightIcon
                                      className="h-5 w-5 text-[#7B7B8B]"
                                      strokeWidth={1.8}
                                    />
                                  )}
                                </button>
                              </CollapsibleTrigger>

                              <CollapsibleContent>
                                <div className="ml-[58px] flex flex-col py-2">
                                  {item.subItems.map(
                                    (subItem) => {
                                      const subItemActive =
                                        isPathActive(
                                          subItem.href,
                                        );

                                      return (
                                        <Link
                                          key={subItem.title}
                                          prefetch={false}
                                          href={subItem.href}
                                          target={
                                            subItem.href.includes(
                                              "https://",
                                            )
                                              ? "_blank"
                                              : "_self"
                                          }
                                          onClick={
                                            closeMobileMenu
                                          }
                                          className={`
                                            rounded-lg
                                            px-3
                                            py-2.5
                                            text-[14px]
                                            transition-colors
                                            ${
                                              subItemActive
                                                ? "font-medium text-[#F5A000]"
                                                : "text-[#57577E] hover:bg-[#FAFAFC] hover:text-[#F5A000]"
                                            }
                                          `}
                                        >
                                          {subItem.title}
                                        </Link>
                                      );
                                    },
                                  )}
                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          );
                        }

                        /*
                         * =====================================
                         * NORMAL NAV ITEM
                         * =====================================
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
                                  ? "bg-[#FFF9ED] text-[#F5A000]"
                                  : "bg-transparent text-[#202758] hover:bg-[#FAFAFC]"
                              }
                            `}
                          >
                            {/* Active left line */}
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
                                  bg-[#FFA500]
                                "
                              />
                            )}

                            {/* Item icon */}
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
                                    ? "bg-[#FFF8E9] text-[#F5A000]"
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

                            <ChevronRightIcon
                              className="h-5 w-5 text-[#7B7B8B]"
                              strokeWidth={1.8}
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </nav>

                  {/* Divider before authentication */}
                  <div className="mx-7 h-px bg-[#ECECF0]" />

                  {/* ========================================= */}
                  {/* LOGIN / SIGN UP */}
                  {/* ========================================= */}

                  <div className="px-6 py-6">

                    {/*
                      Keep the existing SheetButtons component
                      so existing login/signup routing and auth
                      behaviour are preserved.
                    */}
                    <div className="w-full">
                      <SheetButtons />
                    </div>

                  </div>

                  {/* ========================================= */}
                  {/* BOTTOM BRANDING */}
                  {/* ========================================= */}

                  <div className="mt-auto overflow-hidden">
                    <div
                      className="
                        relative
                        min-h-[150px]
                        w-full
                        overflow-hidden
                        px-10
                        pb-8
                        pt-10
                      "
                    >
                      {/* Decorative soft background */}
                      <div
                        className="
                          pointer-events-none
                          absolute
                          -bottom-[95px]
                          -right-[85px]
                          h-[220px]
                          w-[300px]
                          rounded-[50%]
                          bg-[#FFF5E2]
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
                          bg-[#FFF9EE]
                        "
                      />

                      <div className="relative z-10 flex items-end gap-5">

                        <div className="flex flex-col items-center">
                          <SendIcon
                            className="h-7 w-7 rotate-[-15deg] text-[#F5A000]"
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
                              border-[#F5A000]/40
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
                          Better Events
                          <br />
                          Brighter Connections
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