function getBetterAuthUrl(): string {
  const url = process.env.BETTER_AUTH_URL;

  if (!url) {
    throw new Error("BETTER_AUTH_URL is not configured.");
  }

  return url;
}

async function handler(request: Request) {
  const incomingUrl = new URL(request.url);
  const targetUrl = new URL(
    `/api/auth${incomingUrl.pathname.replace(/^\/api\/auth/, "")}${incomingUrl.search}`,
    getBetterAuthUrl(),
  );

  const headers = new Headers(request.headers);

  headers.set("host", new URL(getBetterAuthUrl()).host);
  headers.delete("connection");
  headers.delete("content-length");

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body:
      request.method === "GET" || request.method === "HEAD"
        ? undefined
        : await request.arrayBuffer(),
    redirect: "manual",
    cache: "no-store",
  });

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

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
  handler as OPTIONS,
};
