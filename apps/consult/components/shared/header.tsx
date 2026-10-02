"use client";

import {
  AlignRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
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
                w-[56vw]
                min-w-[245px]
                max-w-[285px]
                border-l
                border-black/[0.06]
                bg-[#fffaf1]
                p-0
                sm:w-[285px]
                sm:min-w-[285px]
                sm:max-w-[285px]
              "
            >
              <SheetHeader className="sr-only">
                <SheetTitle>AD Consult</SheetTitle>

                <SheetDescription>
                  Education, visa and consultation services
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">

                <div
                  className="
                    flex
                    min-h-[100dvh]
                    w-full
                    flex-col
                    items-center
                    px-5
                    pb-10
                    pt-[72px]
                  "
                >
                  {/* NAVIGATION */}
                  <nav className="w-full">
                    <div className="flex w-full flex-col items-center">

                      {navLinks.map((item) => {
                        const active = isItemActive(item);

                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="flex w-full flex-col items-center"
                              open={isServiceOpen}
                              onOpenChange={setIsServiceOpen}
                            >
                              <CollapsibleTrigger asChild>
                                <button
                                  type="button"
                                  className={`
                                    flex
                                    min-h-[40px]
                                    w-full
                                    items-center
                                    justify-center
                                    border-0
                                    bg-transparent
                                    px-2
                                    py-2
                                    text-center
                                    text-[13px]
                                    font-medium
                                    transition-colors
                                    sm:min-h-[44px]
                                    sm:text-[14px]
                                    ${
                                      active
                                        ? "text-[#A85D00]"
                                        : "text-[#2b2768] hover:text-[#A85D00]"
                                    }
                                  `}
                                >
                                  <span>{item.title}</span>

                                  {isServiceOpen ? (
                                    <ChevronUpIcon className="ml-1.5 h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronDownIcon className="ml-1.5 h-3.5 w-3.5" />
                                  )}
                                </button>
                              </CollapsibleTrigger>

                              <CollapsibleContent className="w-full">
                                <ul className="flex w-full flex-col items-center pb-1">

                                  {item.subItems.map((subItem) => {
                                    const subItemActive = isPathActive(
                                      subItem.href,
                                    );

                                    return (
                                      <li
                                        key={subItem.title}
                                        className="w-full"
                                      >
                                        <Link
                                          prefetch={false}
                                          href={subItem.href}
                                          onClick={closeMobileMenu}
                                          className={`
                                            flex
                                            min-h-[34px]
                                            w-full
                                            items-center
                                            justify-center
                                            px-2
                                            py-1.5
                                            text-center
                                            text-[12px]
                                            font-normal
                                            transition-colors
                                            ${
                                              subItemActive
                                                ? "text-[#A85D00]"
                                                : "text-[#514D83] hover:text-[#A85D00]"
                                            }
                                          `}
                                        >
                                          {subItem.title}
                                        </Link>
                                      </li>
                                    );
                                  })}

                                </ul>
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
                            className={`
                              flex
                              min-h-[40px]
                              w-full
                              items-center
                              justify-center
                              border-0
                              bg-transparent
                              px-2
                              py-2
                              text-center
                              text-[13px]
                              font-medium
                              transition-colors
                              sm:min-h-[44px]
                              sm:text-[14px]
                              ${
                                active
                                  ? "text-[#A85D00]"
                                  : "text-[#2b2768] hover:text-[#A85D00]"
                              }
                            `}
                          >
                            {item.title}
                          </Link>
                        );
                      })}

                    </div>
                  </nav>

                  {/* LOGIN / SIGN UP */}
                  <div className="mt-3 flex w-[118px] flex-col items-center justify-center">
                    <SheetButtons />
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