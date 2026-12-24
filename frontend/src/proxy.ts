import { NextResponse, type NextRequest } from "next/server";
import { authEnabled } from "@/lib/env";
import { updateSession } from "@/lib/supabase/proxy";

const ACCOUNT_ROUTES = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/mfa-challenge",
  "/auth",
  "/dashboard",
  "/bookmarks",
  "/profile",
  "/notifications",
  "/admin",
];

export function proxy(request: NextRequest) {
  if (!authEnabled) {
    const { pathname } = request.nextUrl;
    const isAccountRoute = ACCOUNT_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );
    return isAccountRoute
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
