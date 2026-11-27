import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// MVP admin auth: one shared password from ADMIN_PASSWORD, with an HMAC-signed httpOnly cookie.
// Phase 2 replaces this with real accounts and roles (admin / editor / student). See docs/02-architecture.md.

export const ADMIN_COOKIE = "sscje_admin";
const DEV_DEFAULT = "admin";

export function adminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (pw && pw.length > 0) return pw;
  return process.env.NODE_ENV === "production" ? null : DEV_DEFAULT;
}

export function usingDevPassword(): boolean {
  return !process.env.ADMIN_PASSWORD && process.env.NODE_ENV !== "production";
}

function token(pw: string): string {
  return createHmac("sha256", pw).update("sscje-admin-session-v1").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(candidate: string): boolean {
  const pw = adminPassword();
  return pw !== null && safeEqual(candidate, pw);
}

export function sessionToken(): string | null {
  const pw = adminPassword();
  return pw ? token(pw) : null;
}

export async function isAdmin(): Promise<boolean> {
  // Read cookies FIRST, unconditionally: it marks the route as dynamic. Returning early before
  // this call would let Next prerender the "not logged in" result as a static page at build time.
  const got = (await cookies()).get(ADMIN_COOKIE)?.value;
  const expected = sessionToken();
  return Boolean(expected && got && safeEqual(got, expected));
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
