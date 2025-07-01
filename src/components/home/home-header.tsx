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
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { homeNavLinks } from "@/constants/home/home-nav-links";

export function HomeHeader() {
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
      className={`sticky top-0 z-50 bg-background w-full max-w-[80rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center gap-6">
        <Link href="/">
          <Image
            src="/images/logos/logo-semi.png"
            alt="logo"
            width={100}
            height={100}
            className="w-20 h-auto"
          />
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex">
          <NavigationMenuList>
            {homeNavLinks.map((item) => {
              if (item.subItems) {
                return (
                  <NavigationMenuItem key={item.title}>
                    <Link href={item.href}>
                      <NavigationMenuTrigger className="text-base h-10 px-5">
                        {item.title}
                      </NavigationMenuTrigger>
                    </Link>
                    <NavigationMenuContent>
                      <ul className="grid gap-2 p-1 w-[280px] lg:w-[560px] lg:grid-cols-2">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              href={subItem.href}
                              target={
                                subItem.href.includes("https://")
                                  ? "_blank"
                                  : "_self"
                              }
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {subItem.title}
                              </div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {subItem.description}
                              </p>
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
      </div>

      <div className="flex items-center gap-2">
        <Link href="/login" className="hidden lg:inline">
          <Button size="lg">Login</Button>
        </Link>

        <Sheet>
          <SheetTrigger asChild className="inline lg:hidden">
            <AlignRightIcon className="w-7 h-7 cursor-pointer" />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="sr-only">
              <SheetTitle>AD Express Services</SheetTitle>
              <SheetDescription>
                Comprehensive Solutions for Your Needs
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="h-[100dvh] w-full py-12">
              <div className="flex flex-col gap-4 items-center justify-center">
                <NavigationMenu className="max-h-max">
                  <NavigationMenuList className="flex flex-col gap-4 items-center">
                    {homeNavLinks.map((item) => {
                      if (item.subItems) {
                        return (
                          <Collapsible
                            key={item.title}
                            className="flex flex-col gap-4"
                          >
                            <CollapsibleTrigger asChild>
                              <div className="flex gap-2 items-center justify-center w-full px-4 py-2">
                                <p className="font-medium text-sm">
                                  {item.title}
                                </p>
                                <ChevronDownIcon className="h-4 w-4" />
                              </div>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <ul className="flex flex-col gap-4 items-center">
                                {item.subItems.map((subItem) => (
                                  <li key={subItem.title}>
                                    <Link
                                      href={subItem.href}
                                      target={
                                        subItem.href.includes("https://")
                                          ? "_blank"
                                          : "_self"
                                      }
                                      className={navigationMenuTriggerStyle()}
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
                        <NavigationMenuItem key={item.title}>
                          <Link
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

                <Link href="/login">
                  <Button>Login</Button>
                </Link>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
