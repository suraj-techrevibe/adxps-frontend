"use client";

import {
  AlignRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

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
  const [isServiceOpen, setIsSerivceOpen] = useState<boolean>(false);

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
  }, [lastScrollY]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-background transition-transform duration-300",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[80rem] items-center justify-between px-4 sm:h-18 sm:px-6">
        <Link
          prefetch={false}
          href="/"
          className="min-w-0 flex-1"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
            alt="AD Consult"
            width={100}
            height={100}
            priority={true}
            className="h-auto w-9 sm:w-10"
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

        <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:gap-2">
          <div className="shrink-0">
            <DomainNavigationPopover domainNavItems={domainNavItems} />
          </div>

          <div className="shrink-0">
            <UserMenu />
          </div>

          <Sheet>
            <SheetTrigger
              asChild
              className="inline-flex shrink-0 min-[1200px]:hidden"
            >
              <AlignRightIcon className="h-6 w-6 cursor-pointer sm:h-7 sm:w-7" />
            </SheetTrigger>

            <SheetContent className="w-[90vw] max-w-sm p-0 sm:max-w-md">
              <SheetHeader className="sr-only">
                <SheetTitle>AD Consult</SheetTitle>
                <SheetDescription>
                  Education, visa and consultation services
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="h-[100dvh] w-full py-10 sm:py-12">
                <div className="flex w-full flex-col items-start justify-center gap-4 px-4 sm:px-6">
                  <div className="max-h-max w-full">
                    <div className="flex w-full flex-col items-start">
                      {navLinks.map((item) => {
                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="flex w-full flex-col"
                              open={isServiceOpen}
                              onOpenChange={(value) => setIsSerivceOpen(value)}
                            >
                              <CollapsibleTrigger asChild>
                                <div className="flex w-full items-center justify-between gap-2 border-b py-3">
                                  <p className="text-sm font-semibold">
                                    {item.title}
                                  </p>

                                  {isServiceOpen ? (
                                    <ChevronUpIcon className="size-4 shrink-0" />
                                  ) : (
                                    <ChevronDownIcon className="size-4 shrink-0" />
                                  )}
                                </div>
                              </CollapsibleTrigger>

                              <CollapsibleContent className="w-full">
                                <ul className="flex w-full flex-col items-start">
                                  {item.subItems.map((subItem) => (
                                    <li
                                      key={subItem.title}
                                      className="w-full border-b py-3 pl-4 sm:pl-6"
                                    >
                                      <Link
                                        prefetch={false}
                                        href={subItem.href}
                                        className="flex items-center justify-between gap-2"
                                      >
                                        <p className="min-w-0 text-sm font-medium">
                                          {subItem.title}
                                        </p>

                                        <ChevronRightIcon className="size-4 shrink-0" />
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
                            className="flex w-full items-center justify-between gap-2 border-b py-3"
                          >
                            <p className="min-w-0 text-sm font-semibold">
                              {item.title}
                            </p>

                            <ChevronRightIcon className="size-4 shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <SheetButtons />
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}