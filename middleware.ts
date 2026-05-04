import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/cms" || request.nextUrl.pathname === "/cms/") {
    return NextResponse.redirect(new URL("/studio", request.url));
  }

  if (request.nextUrl.pathname.startsWith("/cms/")) {
    const studioPath = request.nextUrl.pathname.replace(/^\/cms/, "/studio");
    return NextResponse.redirect(new URL(studioPath, request.url));
  }

  const response = NextResponse.next();

  if (request.nextUrl.pathname.startsWith("/api/preview")) {
    response.headers.set("x-robots-tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/cms", "/cms/:path*", "/api/preview/:path*"],
};
