import { NextResponse } from "next/server";
import { z } from "zod";
import { ROLES } from "@/core/auth/rbac";
import {
  encodeSessionToken,
  getServerSession,
  getSessionCookieConfig,
} from "@/core/auth/session";
import { getServerEnv } from "@/core/config/env";
import { NO_STORE_HEADERS } from "@/core/security/headers";

const createSessionSchema = z.object({
  userId: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(ROLES),
});

export async function GET() {
  const session = await getServerSession();
  return NextResponse.json(
    { authenticated: Boolean(session), user: session },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const parsed = createSessionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const token = encodeSessionToken(parsed.data);
  const response = NextResponse.json(
    { authenticated: true, user: parsed.data },
    { status: 200, headers: NO_STORE_HEADERS }
  );
  response.cookies.set(getSessionCookieConfig(token));
  return response;
}

export async function DELETE() {
  const { SESSION_COOKIE_NAME } = getServerEnv();
  const response = NextResponse.json(
    { authenticated: false },
    { status: 200, headers: NO_STORE_HEADERS }
  );
  response.cookies.delete(SESSION_COOKIE_NAME);
  return response;
}
