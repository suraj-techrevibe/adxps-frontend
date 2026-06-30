"use client";

import Link from "next/link";
import Image from "next/image";
import { AlignRightIcon } from "lucide-react";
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
        "sticky top-0 z-50 bg-[#FEF5E6] w-full max-w-[80rem] mx-auto h-18 px-6 md:px-12 flex justify-between items-center border-b border-[#F97316]/20 transition-transform duration-300",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <Link prefetch={false} href="/" className="flex-1">
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNLrzKMJ9c9esV7rxhb30JdIvutYKFjf5wqTaR"
          alt="logo"
          width={100}
          height={100}
          priority={true}
          className="w-14 h-auto"
        />
      </Link>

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

      <div className="flex items-center gap-2 flex-1 justify-end">
        <DomainNavigationPopover domainNavItems={domainNavItems} />

        <UserMenu />

        <Sheet>
          <SheetTrigger asChild className="inline lg:hidden">
            <AlignRightIcon className="w-7 h-7 cursor-pointer" />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="sr-only">
              <SheetTitle>AD Travel</SheetTitle>
              <SheetDescription>
                Seamless Booking, Endless Adventures.
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full py-12">
              <div className="flex flex-col gap-4 items-center justify-center">
                <NavigationMenu className="max-h-max">
                  <NavigationMenuList className="flex-col gap-4">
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

                <SheetButtons />
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
