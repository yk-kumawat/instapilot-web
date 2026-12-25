import handler from "vinext/server/fetch-handler";

type WorkerEnv = NonNullable<Parameters<typeof handler.fetch>[1]> & {
  API: Fetcher;
  BETTER_AUTH_URL: string;
};

type WorkerContext = Parameters<typeof handler.fetch>[2];

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    ctx: WorkerContext,
  ): Promise<Response> {
    const incomingUrl = new URL(request.url);
    const pathname = incomingUrl.pathname;

    const isProtectedRoute =
      pathname === "/dashboard" || pathname.startsWith("/dashboard/");
    const isAuthPage = pathname === "/login" || pathname === "/signup";

    if (isProtectedRoute || isAuthPage) {
      let isAuthenticated = false;

      try {
        const sessionUrl = new URL("/api/auth/get-session", env.BETTER_AUTH_URL);
        const sessionRequest = new Request(sessionUrl, {
          method: "GET",
          headers: {
            Cookie: request.headers.get("cookie") || "",
          },
        });
        const sessionResponse = await env.API.fetch(sessionRequest);
        const sessionData = sessionResponse.ok
          ? (await sessionResponse.json()) as { user?: { id?: string } | null }
          : null;
        isAuthenticated = Boolean(sessionData?.user?.id);
      } catch (error) {
        console.error("Session verification failed:", error);
      }

      if (isProtectedRoute && !isAuthenticated) {
        return Response.redirect(new URL("/", request.url), 307);
      }

      if (isAuthPage && isAuthenticated) {
        return Response.redirect(new URL("/dashboard", request.url), 307);
      }

      const headers = new Headers(request.headers);
      headers.set("x-instapilot-session-verified", "true");
      request = new Request(request, { headers });
    }

    const isBackendRequest =
      pathname === "/api/auth" ||
      pathname.startsWith("/api/auth/") ||
      pathname === "/api/account/check" ||
      pathname === "/api/instagram/accounts" ||
      pathname === "/api/instagram/connect";

    if (isBackendRequest) {
      const targetUrl = new URL(
        `${pathname}${incomingUrl.search}`,
        env.BETTER_AUTH_URL,
      );
      const upstreamRequest = new Request(targetUrl, request);
      const response = await env.API.fetch(upstreamRequest);

      const responseHeaders = new Headers(response.headers);

      responseHeaders.delete("content-encoding");
      responseHeaders.delete("content-length");
      responseHeaders.delete("transfer-encoding");

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
      });
    }

    return handler.fetch(request, env, ctx);
  },
};
