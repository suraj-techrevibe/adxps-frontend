import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const hasAuthCookie =
    request.cookies.has("access_token") ||
    request.cookies.has("refresh_token");

  if (!hasAuthCookie) {
    const authDomain =
      process.env.NEXT_PUBLIC_DOMAIN_AUTH ?? "http://localhost:3001";
    const loginUrl = new URL("/login", authDomain);
    loginUrl.searchParams.set("redirect", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icons|images|robots.txt|sitemap.xml|manifest.webmanifest).*)",
  ],
};
