import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const { pathname } = url;

  const isProtected = pathname.startsWith("/studio");
  const isSignInPage = pathname === "/sign-in";

  const cookie = request.cookies.get("admin_auth");

  const isAuthenticated = cookie?.value === process.env.ADMIN_COOKIE_SECRET;

  // 1. Redirect unauthenticated users to sign-in if accessing protected routes
  if (isProtected && !isAuthenticated) {
    const signInUrl = new URL("/sign-in", request.url);
    return NextResponse.redirect(signInUrl);
  }

  // 2. Redirect authenticated users away from sign-in page
  if (isSignInPage && isAuthenticated) {
    const studioUrl = new URL("/studio", request.url);
    return NextResponse.redirect(studioUrl);
  }

  // Default: allow access
  return NextResponse.next();
}

export const config = {
  matcher: ["/studio/:path*", "/sign-in"],
};
