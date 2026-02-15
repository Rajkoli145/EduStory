import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Get session token from cookies
    const sessionToken = request.cookies.get("authjs.session-token") ||
        request.cookies.get("__Secure-authjs.session-token");

    const isAuthenticated = !!sessionToken;

    // Public routes
    const publicRoutes = ["/", "/login", "/signup"];
    const isPublicRoute = publicRoutes.includes(pathname);

    // Protected routes
    const protectedRoutes = ["/dashboard", "/my-stories"];
    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

    // If authenticated user tries to access login/signup, redirect to dashboard
    if (isAuthenticated && (pathname === "/login" || pathname === "/signup")) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // If unauthenticated user tries to access protected route, redirect to login
    if (!isAuthenticated && isProtectedRoute) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
