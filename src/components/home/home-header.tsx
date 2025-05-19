import React from "react";
import Link from "next/link";
import { AlignRightIcon } from "lucide-react";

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
import { homeNavLinks } from "@/constants/home-nav-links";

export function HomeHeader() {
  return (
    <header className="w-full max-w-[84rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border">
      <Link href="/">
        <h2 className="text-2xl font-black">ADXPS</h2>
      </Link>

      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          {homeNavLinks.map((item, index) => {
            return (
              <NavigationMenuItem key={index}>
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
                {homeNavLinks.map((item, index) => {
                  return (
                    <NavigationMenuItem key={index}>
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
