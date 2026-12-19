export async function GET(request: Request) {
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
    const headers = new Headers();

    const cookie = request.headers.get("cookie");

    if (cookie) {
      headers.set("Cookie", cookie);
    }

    const response = await fetch(
      new URL("/api/instagram/accounts", workerUrl),
      {
        method: "GET",
        headers,
        cache: "no-store",
      },
    );

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Instagram accounts proxy error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to retrieve Instagram accounts.",
      },
      { status: 502 },
    );
  }
}