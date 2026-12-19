export async function POST(request: Request) {
  const workerUrl = process.env.BETTER_AUTH_URL;

  if (!workerUrl) {
    return Response.json(
      {
        success: false,
        error: "Backend URL is not configured.",
      },
      { status: 500 },
    );
  }

  try {
    const headers = new Headers({
      "Content-Type": "application/json",
    });

    // Forward the Better Auth session cookie.
    const cookie = request.headers.get("cookie");

    if (cookie) {
      headers.set("Cookie", cookie);
    }

    // Preserve the browser's origin for Worker validation.
    const origin = request.headers.get("origin");

    if (origin) {
      headers.set("Origin", origin);
    }

    const response = await fetch(
      new URL("/api/instagram/connect", workerUrl),
      {
        method: "POST",
        headers,
        cache: "no-store",
      },
    );

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Instagram connect proxy error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to initiate Instagram connection.",
      },
      { status: 502 },
    );
  }
}