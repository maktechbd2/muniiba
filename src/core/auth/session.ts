import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getServerEnv } from "@/core/config/env";
import { hasPermission, ROLES, type Permission, type Role } from "./rbac";

const sessionPayloadSchema = z.object({
  userId: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(ROLES),
  exp: z.number().int().positive(),
});

export type SessionUser = Omit<z.infer<typeof sessionPayloadSchema>, "exp">;
export type SessionPayload = z.infer<typeof sessionPayloadSchema>;

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function encodeSessionToken(
  user: SessionUser,
  ttlSeconds = 60 * 60 * 24 * 7
): string {
  const { SESSION_SECRET } = getServerEnv();
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encoded, SESSION_SECRET);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const { SESSION_SECRET } = getServerEnv();
  const expectedSig = signPayload(encoded, SESSION_SECRET);

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const raw = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as unknown;
    const parsed = sessionPayloadSchema.safeParse(raw);
    if (!parsed.success) return null;
    if (parsed.data.exp <= Math.floor(Date.now() / 1000)) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<SessionUser | null> {
  const { SESSION_COOKIE_NAME } = getServerEnv();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const verified = verifySessionToken(token);
  if (!verified) return null;

  return {
    userId: verified.userId,
    email: verified.email,
    name: verified.name,
    role: verified.role,
  };
}

export async function requireSession(redirectTo = "/login"): Promise<SessionUser> {
  const session = await getServerSession();
  if (!session) {
    redirect(redirectTo);
  }
  return session;
}

export async function requirePermission(
  permission: Permission,
  fallbackPath = "/"
): Promise<SessionUser> {
  const session = await requireSession("/login");
  if (!hasPermission(session.role, permission)) {
    redirect(fallbackPath);
  }
  return session;
}

export function getSessionCookieConfig(token: string, maxAgeSeconds = 60 * 60 * 24 * 7) {
  const env = getServerEnv();
  return {
    name: env.SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export type { Role };
