"use client";

import {
  AlignRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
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
    <header className="sticky top-0 z-[100] w-full border-b border-black/[0.05] bg-[#fffaf1] shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
      <div className="relative mx-auto flex h-16 w-full max-w-[80rem] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 md:px-8 min-[1200px]:h-[82px] min-[1200px]:px-6">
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

        <div className="ml-auto flex min-w-0 items-center justify-end gap-1.5 sm:gap-2 min-[1200px]:gap-2.5">
          <div className="flex shrink-0 items-center">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          <div className="hidden shrink-0 items-center min-[1200px]:flex">
            <UserMenu />
          </div>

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

            <SheetContent className="w-[92vw] max-w-[390px] p-0 sm:w-[430px] sm:max-w-[430px] md:w-[460px] md:max-w-[460px]">
              <SheetHeader className="sr-only">
                <SheetTitle>AD Consult</SheetTitle>

                <SheetDescription>
                  Education, visa and consultation services
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">
                <div className="flex min-h-[100dvh] w-full flex-col px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 md:px-7">
                  <div className="mb-6 flex items-center sm:mb-8">
                    <Link
                      prefetch={false}
                      href="/"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center"
                    >
                      <Image
                        unoptimized={true}
                        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
                        alt="AD Consult"
                        width={100}
                        height={100}
                        className="h-auto w-[52px] sm:w-[56px]"
                      />
                    </Link>
                  </div>

                  <nav className="w-full">
                    <div className="flex w-full flex-col items-start">
                      {navLinks.map((item) => {
                        const active = isItemActive(item);

                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="flex w-full flex-col"
                              open={isServiceOpen}
                              onOpenChange={setIsServiceOpen}
                            >
                              <CollapsibleTrigger asChild>
                                <button
                                  type="button"
                                  className={`flex min-h-[52px] w-full items-center justify-between gap-3 border-b px-2 py-3 text-left transition-colors sm:min-h-[56px] ${
                                    active
                                      ? "bg-[#FFF0D0] text-[#A85D00]"
                                      : "text-[#2b2768]"
                                  }`}
                                >
                                  <span className="min-w-0 text-[15px] font-semibold sm:text-[16px]">
                                    {item.title}
                                  </span>

                                  {isServiceOpen ? (
                                    <ChevronUpIcon className="h-[18px] w-[18px] shrink-0" />
                                  ) : (
                                    <ChevronDownIcon className="h-[18px] w-[18px] shrink-0" />
                                  )}
                                </button>
                              </CollapsibleTrigger>

                              <CollapsibleContent className="w-full">
                                <ul className="flex w-full flex-col items-start bg-muted/20">
                                  {item.subItems.map((subItem) => {
                                    const subItemActive = isPathActive(
                                      subItem.href,
                                    );

                                    return (
                                      <li
                                        key={subItem.title}
                                        className="w-full border-b"
                                      >
                                        <Link
                                          prefetch={false}
                                          href={subItem.href}
                                          onClick={closeMobileMenu}
                                          className={`flex min-h-[50px] w-full items-center justify-between gap-3 py-3 pl-4 pr-1 transition-colors sm:min-h-[54px] sm:pl-6 sm:pr-2 ${
                                            subItemActive
                                              ? "bg-[#FFF0D0] text-[#A85D00]"
                                              : "hover:bg-muted/40"
                                          }`}
                                        >
                                          <span className="min-w-0 text-[14px] font-medium leading-5 sm:text-[15px]">
                                            {subItem.title}
                                          </span>

                                          <ChevronRightIcon className="h-4 w-4 shrink-0" />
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
                            className={`flex min-h-[52px] w-full items-center justify-between gap-3 border-b px-2 py-3 transition-colors sm:min-h-[56px] ${
                              active
                                ? "bg-[#FFF0D0] text-[#A85D00]"
                                : "text-[#2b2768] hover:bg-muted/30"
                            }`}
                          >
                            <span className="min-w-0 text-[15px] font-semibold sm:text-[16px]">
                              {item.title}
                            </span>

                            <ChevronRightIcon className="h-[18px] w-[18px] shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  </nav>

                  <div className="mt-7 w-full sm:mt-8">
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