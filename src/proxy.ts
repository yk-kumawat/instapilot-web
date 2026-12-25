import { NextRequest, NextResponse } from "next/server";

type SessionResponse = {
  user?: { id: string } | null;
}

export async function proxy(request: NextRequest) {
  // The Cloudflare Worker entrypoint performs this check through its service
  // binding before handing the request to Vinext.
  if (request.headers.get("x-instapilot-session-verified") === "true") {
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname;

  const isProtectedRoute = pathname.startsWith("/dashboard");
  const isAuthRoute = pathname === "/login" || pathname === "/signup";

  if (!isProtectedRoute && !isAuthRoute) {
    return NextResponse.next();
  }

  const backendUrl = process.env.BETTER_AUTH_URL;

  if (!backendUrl) {
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  try {
    const response = await fetch(new URL("/api/auth/get-session", backendUrl), {
      method: "GET",
      headers: {
        Cookie: request.headers.get("cookie") || "",
      },
      cache: "no-store",
    });

    const sessionData: SessionResponse | null = response.ok
      ? await response.json()
      : null;
    const isAuthenticated = Boolean(sessionData?.user);

    if (isProtectedRoute && !isAuthenticated) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (isAuthRoute && isAuthenticated) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Session verification failed:", error);

    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
};
