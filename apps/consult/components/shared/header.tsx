"use client";

import {
  AlignRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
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
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu";
import { UserMenu } from "@/components/shared/user-menu";
import { SheetButtons } from "@/components/shared/sheet-buttons";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { DomainNavigationPopover } from "@workspace/ui/components/domain-navigation-popover";

import { navLinks } from "@/constants/nav-links";
import { domainNavItems } from "@/constants/domain-nav-items";

export function Header() {
  const [isServiceOpen, setIsServiceOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState<boolean>(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServiceOpen(false);
  };

  const openServicesMenu = () => {
    setIsServiceOpen(true);
    setIsMobileMenuOpen(true);
  };

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-black/[0.05] bg-background shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex h-16 w-full max-w-[80rem] items-center justify-between gap-3 bg-background px-4 sm:h-[72px] sm:px-6 md:px-8 min-[1200px]:px-6">
        <Link
          prefetch={false}
          href="/"
          className="flex shrink-0 items-center"
          aria-label="AD Consult home"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
            alt="AD Consult"
            width={100}
            height={100}
            priority={true}
            className="h-auto w-[38px] sm:w-[42px] md:w-[44px] min-[1200px]:w-10"
          />
        </Link>

        <NavigationMenu
          viewport={false}
          className="hidden min-[1200px]:flex"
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

        <div className="flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-1.5 md:gap-2">
          <div className="flex shrink-0 items-center">
            <DomainNavigationPopover
              domainNavItems={domainNavItems}
            />
          </div>

          <div className="flex shrink-0 items-center">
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
                className="ml-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-11 sm:w-11 min-[1200px]:hidden"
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
                        className="h-auto w-[44px] sm:w-[48px]"
                      />
                    </Link>
                  </div>

                  <nav className="w-full">
                    <div className="flex w-full flex-col items-start">
                      {navLinks.map((item) => {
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
                                  className="flex min-h-[52px] w-full items-center justify-between gap-3 border-b px-1 py-3 text-left sm:min-h-[56px] sm:px-2"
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
                                  {item.subItems.map((subItem) => (
                                    <li
                                      key={subItem.title}
                                      className="w-full border-b"
                                    >
                                      <Link
                                        prefetch={false}
                                        href={subItem.href}
                                        onClick={closeMobileMenu}
                                        className="flex min-h-[50px] w-full items-center justify-between gap-3 py-3 pl-4 pr-1 transition-colors hover:bg-muted/40 sm:min-h-[54px] sm:pl-6 sm:pr-2"
                                      >
                                        <span className="min-w-0 text-[14px] font-medium leading-5 sm:text-[15px]">
                                          {subItem.title}
                                        </span>

                                        <ChevronRightIcon className="h-4 w-4 shrink-0" />
                                      </Link>
                                    </li>
                                  ))}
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
                            className="flex min-h-[52px] w-full items-center justify-between gap-3 border-b px-1 py-3 transition-colors hover:bg-muted/30 sm:min-h-[56px] sm:px-2"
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

      <div className="border-t border-black/[0.05] bg-background min-[1200px]:hidden">
        <div className="mx-auto w-full max-w-[80rem] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <nav
            className="flex min-w-max items-center gap-1 px-4 py-2 sm:gap-2 sm:px-6 md:justify-center md:px-8"
            aria-label="Primary mobile navigation"
          >
            {navLinks.map((item) => {
              if (item.subItems) {
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={openServicesMenu}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-[#2b2768] transition-colors hover:bg-[#fff0db] sm:h-10 sm:px-4 sm:text-[14px]"
                  >
                    {item.title}

                    <ChevronDownIcon className="h-3.5 w-3.5 shrink-0" />
                  </button>
                );
              }

              return (
                <Link
                  key={item.title}
                  prefetch={false}
                  href={item.href}
                  className="inline-flex h-9 shrink-0 items-center rounded-full px-3 text-[13px] font-medium text-[#2b2768] transition-colors hover:bg-[#fff0db] sm:h-10 sm:px-4 sm:text-[14px]"
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}