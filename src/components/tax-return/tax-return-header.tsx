"use client";

import Link from "next/link";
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
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { taxReturnNavLinks } from "@/constants/tax-return/tax-return-nav-links";

export function TaxReturnHeader() {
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
  }, [lastScrollY]);

  return (
    <header
      className={`sticky top-0 z-50 bg-background w-full max-w-[80rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <Link href="/tax-return">
        <h2 className="text-2xl font-black">ADTAX</h2>
      </Link>

      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          {taxReturnNavLinks.map((item) => {
            return (
              <NavigationMenuItem key={item.title}>
                <Link
                  href={item.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "text-base h-10 px-5"
                  )}
                >
                  {item.title}
                </Link>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      <Link href="/login" className="hidden md:inline">
        <Button size="lg">Login</Button>
      </Link>

      <Sheet>
        <SheetTrigger asChild className="inline md:hidden">
          <AlignRightIcon className="w-7 h-7 cursor-pointer" />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader className="hidden">
            <SheetTitle>AD Express Services</SheetTitle>
            <SheetDescription className="hidden">
              Comprehensive Solutions for Your Needs
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col justify-center items-center gap-4 h-full">
            <NavigationMenu className="max-h-max">
              <NavigationMenuList className="flex-col gap-4">
                {taxReturnNavLinks.map((item) => {
                  return (
                    <NavigationMenuItem key={item.title}>
                      <Link
                        href={item.href}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "text-base h-10 px-5"
                        )}
                      >
                        {item.title}
                      </Link>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>

            <Link href="/login">
              <Button size="lg">Login</Button>
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
