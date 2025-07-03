import { NextResponse, NextRequest } from "next/server";

export function middleware(_request: NextRequest) {
  console.log("Running middleware");
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!public|_next/static|_next/image|images|videos).*)"],
};
