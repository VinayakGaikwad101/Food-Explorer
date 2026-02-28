import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json({ error: "No URL provided" }, { status: 400 });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 50000);

    const res = await fetch(targetUrl, {
      headers: {
        "User-Agent": "FoodExplorer - Web - Version 1.0",
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Upstream API returned ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error("Proxy fetch failed:", err.message);

    // Check if the error was our AbortController timing out
    if (err.name === "AbortError" || err.message.includes("abort")) {
      return NextResponse.json(
        {
          error:
            "The OpenFoodFacts server took too long to respond. Please try again.",
        },
        { status: 504 }, // 504 Gateway Timeout
      );
    }

    return NextResponse.json(
      { error: "Failed to connect to the food database." },
      { status: 500 },
    );
  }
}
