"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { AlignRightIcon, ChevronDownIcon } from "lucide-react";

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

export function Header() {
  const [lastScrollY, setLastScrollY] = useState<number>(0);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);

  function handleScroll() {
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
  }, [lastScrollY]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#eee3d1] bg-[#fff8ec] transition-transform duration-300",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="mx-auto flex min-h-[88px] w-full max-w-[96rem] items-center justify-between gap-6 px-5 py-3 md:px-8 lg:min-h-[112px] lg:px-10">
        {/* Logo */}
        <Link
          prefetch={false}
          href="/"
          className="flex shrink-0 items-center"
          aria-label="AD Consult Home"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
            alt="AD Consult"
            width={110}
            height={80}
            className="h-auto w-[78px] object-contain sm:w-[88px] lg:w-[96px]"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu
          viewport={false}
          className="hidden flex-1 justify-center xl:flex"
        >
          <NavigationMenuList className="gap-1 2xl:gap-3">
            {navLinks.map((item) => {
              if (item.subItems) {
                return (
                  <NavigationMenuItem key={item.title}>
                    <Link prefetch={false} href={item.href}>
                      <NavigationMenuTrigger className="bg-transparent px-3 text-[15px] font-semibold tracking-[0.04em] text-[#211b63] hover:bg-transparent hover:text-[#ff9418] focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-[#ff9418] 2xl:px-4 2xl:text-base">
                        {item.title}
                      </NavigationMenuTrigger>
                    </Link>

                    <NavigationMenuContent className="border-[#eee3d1] bg-[#fffaf1]">
                      <ul className="grid w-[260px] gap-1 p-2">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              prefetch={false}
                              href={subItem.href}
                              target={
                                subItem.href.includes("https://")
                                  ? "_blank"
                                  : "_self"
                              }
                              className="block select-none rounded-md px-4 py-3 text-sm font-medium text-[#211b63] no-underline outline-none transition-colors hover:bg-[#fff0d8] hover:text-[#ff9418] focus:bg-[#fff0d8] focus:text-[#ff9418]"
                            >
                              {subItem.title}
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
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "bg-transparent px-3 text-[15px] font-semibold tracking-[0.04em] text-[#211b63] hover:bg-transparent hover:text-[#ff9418] focus:bg-transparent 2xl:px-4 2xl:text-base"
                    )}
                  >
                    {item.title}
                  </Link>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <div className="text-[#211b63]">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          <Link
            prefetch={false}
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-md border border-[#b8b4c6] bg-transparent px-5 text-[15px] font-semibold text-[#211b63] transition-colors hover:border-[#211b63] hover:bg-[#f4ecdf]"
          >
            Contact Us
          </Link>

          <Link
            prefetch={false}
            href="/book-appointment"
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#ff9418] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#ec8400]"
          >
            Book Consultation
          </Link>

          <div className="ml-1">
            <UserMenu />
          </div>
        </div>

        {/* Tablet / Mobile Actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <div className="hidden sm:block">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          <UserMenu />

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#211b63] transition-colors hover:bg-[#f4ecdf]"
                aria-label="Open navigation menu"
              >
                <AlignRightIcon className="h-7 w-7" />
              </button>
            </SheetTrigger>

            <SheetContent className="border-l-[#eee3d1] bg-[#fff8ec] p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>AD Consult</SheetTitle>
                <SheetDescription>
                  Education, visa and consultation services
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full">
                <div className="flex min-h-[100dvh] flex-col px-6 py-10">
                  {/* Mobile Logo */}
                  <Link
                    prefetch={false}
                    href="/"
                    className="mb-8 flex justify-center"
                    aria-label="AD Consult Home"
                  >
                    <Image
                      unoptimized={true}
                      src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
                      alt="AD Consult"
                      width={100}
                      height={80}
                      className="h-auto w-[90px] object-contain"
                    />
                  </Link>

                  {/* Mobile Navigation */}
                  <NavigationMenu className="w-full max-w-none">
                    <NavigationMenuList className="flex w-full flex-col items-stretch gap-2">
                      {navLinks.map((item) => {
                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="w-full rounded-lg border border-[#eee3d1] bg-white/50"
                            >
                              <CollapsibleTrigger asChild>
                                <button
                                  type="button"
                                  className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-semibold text-[#211b63]"
                                >
                                  <span>{item.title}</span>
                                  <ChevronDownIcon className="h-4 w-4" />
                                </button>
                              </CollapsibleTrigger>

                              <CollapsibleContent>
                                <ul className="flex flex-col border-t border-[#eee3d1] px-2 py-2">
                                  {item.subItems.map((subItem) => (
                                    <li key={subItem.title}>
                                      <Link
                                        prefetch={false}
                                        href={subItem.href}
                                        target={
                                          subItem.href.includes("https://")
                                            ? "_blank"
                                            : "_self"
                                        }
                                        className="block rounded-md px-4 py-3 text-sm font-medium text-[#211b63] transition-colors hover:bg-[#fff0d8] hover:text-[#ff9418]"
                                      >
                                        {subItem.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </CollapsibleContent>
                            </Collapsible>
                          );
                        }

                        return (
                          <NavigationMenuItem
                            key={item.title}
                            className="w-full"
                          >
                            <Link
                              prefetch={false}
                              href={item.href}
                              className="block w-full rounded-lg border border-[#eee3d1] bg-white/50 px-4 py-3 text-base font-semibold text-[#211b63] transition-colors hover:bg-[#fff0d8] hover:text-[#ff9418]"
                            >
                              {item.title}
                            </Link>
                          </NavigationMenuItem>
                        );
                      })}
                    </NavigationMenuList>
                  </NavigationMenu>

                  {/* Mobile Main Actions */}
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      prefetch={false}
                      href="/contact"
                      className="inline-flex h-12 w-full items-center justify-center rounded-md border border-[#211b63] text-base font-semibold text-[#211b63] transition-colors hover:bg-[#f4ecdf]"
                    >
                      Contact Us
                    </Link>

                    <Link
                      prefetch={false}
                      href="/book-appointment"
                      className="inline-flex h-12 w-full items-center justify-center rounded-md bg-[#ff9418] text-base font-semibold text-white transition-colors hover:bg-[#ec8400]"
                    >
                      Book Consultation
                    </Link>
                  </div>

                  <div className="mt-6">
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