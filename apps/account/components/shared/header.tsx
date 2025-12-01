import React from "react";
import Link from "next/link";
import Image from "next/image";

import { UserMenu } from "@/components/shared/user-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background w-full max-w-[80rem] mx-auto h-18 px-6 flex justify-between items-center border-b border-border">
      <Link prefetch={false} href={process.env.NEXT_PUBLIC_DOMAIN_CORE!}>
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
          alt="logo"
          width={100}
          height={100}
          className="w-10 h-auto"
        />
      </Link>

      <UserMenu />
    </header>
  );
}
