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
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { eventNavLinks } from "@/constants/event/event-nav-links";
import { PublicUserMenu } from "@/components/shared/public-user-menu";
import { PublicSheetButtons } from "@/components/shared/public-sheet-buttons";

export function EventHeader() {
  const [lastScrollY, setLastScrollY] = useState<number>(0);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 72 && currentScrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`sticky top-0 z-50 bg-background w-full max-w-[80rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <Link prefetch={false} href="/events" className="flex-1">
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNn0OGrydWE5botg386TuMpDnq4RSdw0xzfXZN"
          alt="logo"
          width={100}
          height={100}
          className="w-auto h-12"
        />
      </Link>

      <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
          {eventNavLinks.map((item) => {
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

      <div className="flex justify-end items-center gap-2 flex-1">
        <PublicUserMenu />

        <Sheet>
          <SheetTrigger asChild className="inline lg:hidden">
            <AlignRightIcon className="w-7 h-7 cursor-pointer" />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="sr-only">
              <SheetTitle>AD Event</SheetTitle>
              <SheetDescription>
                We Crunch Numbers, So You Don’t Have To
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full py-12">
              <div className="flex flex-col justify-center items-center gap-4 h-full">
                <NavigationMenu className="max-h-max">
                  <NavigationMenuList className="flex-col gap-4">
                    {eventNavLinks.map((item) => {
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

                <PublicSheetButtons />
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
