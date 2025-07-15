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
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { taxationNavLinks } from "@/constants/taxation/taxation-nav-links";

export function TaxationHeader() {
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
      <Link prefetch={false} href="/taxation">
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK"
          alt="logo"
          width={100}
          height={100}
          className="w-auto h-14"
        />
      </Link>

      <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
          {taxationNavLinks.map((item) => {
            return (
              <NavigationMenuItem key={item.title}>
                <Link
                  prefetch={false}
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

      <div className="flex items-center gap-2">
        <Link prefetch={false} href="/login" className="hidden lg:inline">
          <Button size="lg">Login</Button>
        </Link>

        <Link prefetch={false} href="/" className="hidden lg:inline">
          <Button variant="outline" size="lg">
            <Image
              unoptimized={true}
              src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
              alt="logo"
              width={24}
              height={24}
              className="w-5 h-auto"
            />
            Main Page
          </Button>
        </Link>

        <Sheet>
          <SheetTrigger asChild className="inline lg:hidden">
            <AlignRightIcon className="w-7 h-7 cursor-pointer" />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="sr-only">
              <SheetTitle>AD Tax</SheetTitle>
              <SheetDescription>
                We Crunch Numbers, So You Don’t Have To
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full py-12">
              <div className="flex flex-col justify-center items-center gap-4 h-full">
                <NavigationMenu className="max-h-max">
                  <NavigationMenuList className="flex-col gap-4">
                    {taxationNavLinks.map((item) => {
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

                <Link prefetch={false} href="/login">
                  <Button>Login</Button>
                </Link>

                <Link prefetch={false} href="/">
                  <Button variant="outline">Go to Main Page</Button>
                </Link>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
