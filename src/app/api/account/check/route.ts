
export async function POST(request: Request) {
  const workerUrl = process.env.BETTER_AUTH_URL;

  if (!workerUrl) {
    return Response.json(
      { success: false, error: "Backend URL is not configured." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(
      new URL("/api/account/check", workerUrl),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: await request.text(),
        cache: "no-store",
      },
    );

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Account check proxy error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to connect to the authentication server.",
      },
      { status: 502 },
    );
  }
}
