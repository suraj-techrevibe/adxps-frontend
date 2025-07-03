import { NextResponse } from "next/server";

export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!public|_next/static|_next/image|images|videos).*)"],
};
