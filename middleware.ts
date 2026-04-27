import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/cms") {
    return NextResponse.redirect(new URL("/studio", request.url));
  }

  const response = NextResponse.next();

  if (request.nextUrl.pathname.startsWith("/api/preview")) {
    response.headers.set("x-robots-tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/cms", "/api/preview/:path*"],
};
