import { NextResponse } from "next/server";
import { getServerEnv } from "@/core/config/env";
import { NO_STORE_HEADERS } from "@/core/security/headers";

interface CallbackRouteContext {
  params: Promise<{ provider: string }>;
}

/**
 * Thin BFF Webhook proxy for Stripe.
 *
 * CRITICAL (Stripe Gotcha #4):
 * Reads the RAW request body via `await request.text()` — NEVER `request.json()` —
 * so the `stripe-signature` HMAC verification succeeds on the authoritative backend.
 */
export async function POST(request: Request, context: CallbackRouteContext) {
  const { provider } = await context.params;

  if (provider.toLowerCase() !== "stripe") {
    return NextResponse.json(
      { error: `Unsupported payment provider: ${provider}` },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Raw body MUST remain unmodified for `stripe.webhooks.constructEvent(rawBody, sig, secret)`
  const rawBody = await request.text();
  if (!rawBody) {
    return NextResponse.json(
      { error: "Empty webhook payload" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const { API_BASE_URL } = getServerEnv();

  try {
    const upstream = await fetch(`${API_BASE_URL}/webhooks/stripe`, {
      method: "POST",
      headers: {
        "Content-Type": request.headers.get("content-type") ?? "application/json",
        "stripe-signature": signature,
      },
      body: rawBody,
      cache: "no-store",
    });

    const text = await upstream.text();
    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") ?? "application/json",
        ...NO_STORE_HEADERS,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to forward Stripe webhook to backend" },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
