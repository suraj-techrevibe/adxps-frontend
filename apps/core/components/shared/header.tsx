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

import { cn } from "@workspace/ui/lib/utils";
import { navLinks } from "@/constants/nav-links";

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastScrollY]);

  return (
    <header
      id="header"
      className={cn(
        "sticky top-0 z-50 bg-background w-full transition-transform duration-300",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="max-w-[80rem] mx-auto w-full h-18 flex justify-between items-center px-6">
        <Link prefetch={false} href="/" className="flex-1">
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
            alt="logo"
            width={100}
            height={100}
            priority={true}
            className="w-10 h-auto"
          />
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex">
          <NavigationMenuList>
            {navLinks.map((item) => {
              if (item.subItems) {
                return (
                  <NavigationMenuItem key={item.title}>
                    <NavigationMenuTrigger className="cursor-pointer">
                      {item.title}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid grid-cols-2 gap-2 p-1 w-[480px] xl:w-[560px]">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              prefetch={false}
                              href={subItem.href}
                              target="_self"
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
          <UserMenu />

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
                <div className="flex flex-col gap-4 items-start justify-center w-full px-4">
                  <div className="max-h-max w-full">
                    <div className="flex flex-col items-start w-full">
                      {navLinks.map((item) => {
                        if (item.subItems) {
                          return (
                            <Collapsible
                              key={item.title}
                              className="flex flex-col w-full"
                              open={isServiceOpen}
                              onOpenChange={(value) => setIsSerivceOpen(value)}
                            >
                              <CollapsibleTrigger asChild>
                                <div className="flex gap-2 items-center justify-between w-full border-b py-3">
                                  <p className="font-semibold text-sm">
                                    {item.title}
                                  </p>
                                  {isServiceOpen ? (
                                    <ChevronUpIcon className="size-4" />
                                  ) : (
                                    <ChevronDownIcon className="size-4" />
                                  )}
                                </div>
                              </CollapsibleTrigger>

                              <CollapsibleContent>
                                <ul className="flex flex-col items-start w-full">
                                  {item.subItems.map((subItem) => (
                                    <li
                                      key={subItem.title}
                                      className="w-full border-b py-3 pl-6"
                                    >
                                      <Link
                                        prefetch={false}
                                        href={subItem.href}
                                        target={
                                          subItem.href.includes("https://")
                                            ? "_blank"
                                            : "_self"
                                        }
                                        className="flex gap-2 justify-between items-center"
                                      >
                                        <p className="text-sm font-medium">
                                          {subItem.title}
                                        </p>
                                        <ChevronRightIcon className="size-4" />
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
                            className="flex gap-2 justify-between items-center w-full border-b py-3"
                          >
                            <p className="text-sm font-semibold">
                              {item.title}
                            </p>
                            <ChevronRightIcon className="size-4" />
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
