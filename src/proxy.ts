import { NextResponse, type NextRequest } from "next/server";
import { canAccessAdminPath } from "@/core/auth/rbac";
import { verifySessionToken } from "@/core/auth/session";
import { getServerEnv } from "@/core/config/env";
import { siteConfig } from "@/core/config/site";
import { isLocale } from "@/core/i18n";
import { getSecurityHeaders } from "@/core/security/headers";

function applySecurityHeaders(
  response: NextResponse,
  pathname: string,
  isProd: boolean
): NextResponse {
  const headers = getSecurityHeaders(pathname, isProd);
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}

/**
 * Next.js 16 Network Boundary (`proxy.ts`, successor to `middleware.ts`).
 * Handles: Locale cookie negotiation, Security headers, no-store on private routes,
 * and Auth / RBAC route guards for `/account` and `/dashboard`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const env = getServerEnv();
  const isProd = env.NODE_ENV === "production";

  const isAccountRoute = pathname.startsWith("/account");
  const isAdminRoute = pathname.startsWith("/dashboard");
  const isFavouritesRoute = pathname === "/favourites";

  if (isAccountRoute || isAdminRoute) {
    const token = request.cookies.get(env.SESSION_COOKIE_NAME)?.value;
    const session = token ? verifySessionToken(token) : null;

    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return applySecurityHeaders(
        NextResponse.redirect(loginUrl),
        pathname,
        isProd
      );
    }

    if (isAdminRoute && !canAccessAdminPath(session.role, pathname)) {
      return applySecurityHeaders(
        NextResponse.redirect(new URL("/", request.url)),
        pathname,
        isProd
      );
    }
  }

  if (isFavouritesRoute) {
    const token = request.cookies.get(env.SESSION_COOKIE_NAME)?.value;
    const session = token ? verifySessionToken(token) : null;
    if (session) {
      return applySecurityHeaders(
        NextResponse.redirect(new URL("/account/likes", request.url)),
        pathname,
        isProd
      );
    }
  }

  const response = NextResponse.next();

  // Ensure a valid locale cookie exists (default: bn)
  const currentLocale = request.cookies.get(siteConfig.localeCookieName)?.value;
  if (!isLocale(currentLocale)) {
    response.cookies.set(siteConfig.localeCookieName, siteConfig.defaultLocale, {
      path: "/",
      sameSite: "lax",
    });
  }

  return applySecurityHeaders(response, pathname, isProd);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
